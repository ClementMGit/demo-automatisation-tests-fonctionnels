import fs from "fs";
import path from "path";
import fetch from "node-fetch";
import 'dotenv/config';

const apiKey = process.env.GEMINI_API_KEY;

// Charger le prompt et le cahier des charges
const systemPrompt = fs.readFileSync("./prompt.txt", "utf8");
const cahierDesCharges = fs.readFileSync("./cahier.md", "utf8");

// Récupérer tous les fichiers HTML depuis ./templates
const templatesDir = "./templates";
function readHtmlFiles(dir) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  let htmlFiles = [];

  for (const file of files) {
    const fullPath = path.join(dir, file.name);
    if (file.isDirectory()) {
      htmlFiles = htmlFiles.concat(readHtmlFiles(fullPath));
    } else if (file.isFile() && file.name.endsWith(".html")) {
      const content = fs.readFileSync(fullPath, "utf8");
      htmlFiles.push({ path: fullPath, content });
    }
  }
  return htmlFiles;
}

const htmlFiles = readHtmlFiles(templatesDir);

// Nettoyer les caractères non-ASCII problématiques
const sanitizeText = text => text.replace(/[^\x00-\x7F]/g, " ");

// Préparer le message complet pour Gemini
let fullMessage = sanitizeText(`${systemPrompt}\n\nCAHIER DES CHARGES:\n${cahierDesCharges}\n\nFICHIERS HTML EXISTANTS:\n`);

htmlFiles.forEach(file => {
  fullMessage += `=== file: ${file.path} ===\n${sanitizeText(file.content)}\n`;
});

// Supprimer récursivement un dossier
function deleteFolderRecursive(folderPath) {
  if (fs.existsSync(folderPath)) {
    fs.readdirSync(folderPath).forEach((file) => {
      const curPath = path.join(folderPath, file);
      if (fs.lstatSync(curPath).isDirectory()) {
        deleteFolderRecursive(curPath);
      } else {
        fs.unlinkSync(curPath);
      }
    });
    fs.rmdirSync(folderPath);
  }
}

// Dossiers cibles à nettoyer avant génération
const targetDirs = [
  "cypress/e2e/features",
  "cypress/support/step_definitions",
  "cypress/fixtures"
];

targetDirs.forEach(dir => deleteFolderRecursive(dir));

// Fonction fetch avec retry pour gérer les 503
async function fetchWithRetry(url, options, retries = 5, delay = 5000) {
  for (let i = 0; i < retries; i++) {
    const response = await fetch(url, options);
    if (response.status !== 503) return response;
    console.log(`Modèle saturé, tentative ${i + 1} dans ${delay / 1000}s...`);
    await new Promise(r => setTimeout(r, delay));
  }
  throw new Error("Modèle indisponible après plusieurs tentatives");
}

async function run() {
  try {
    const body = JSON.stringify({
      contents: [
        { parts: [ { text: fullMessage } ] }
      ]
    });

    const response = await fetchWithRetry(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "x-goog-api-key": apiKey,
          "Content-Type": "application/json; charset=utf-8"
        },
        body
      }
    );

    const data = await response.json();

    if (!data || !data.candidates || !data.candidates.length) {
      console.error("Erreur réponse API:", data);
      return;
    }

    const candidateContent = data.candidates[0].content;
    let output = "";

    if (Array.isArray(candidateContent.parts)) {
      output = candidateContent.parts.map(p => p.text).join("");
    } else if (typeof candidateContent === "string") {
      output = candidateContent;
    } else {
      console.error("Structure de content inattendue :", candidateContent);
      return;
    }

    // Nettoyer balises Markdown
    output = output.replace(/```(markdown)?/g, "").trim();

    // Découper et générer les fichiers
    const files = output.split(/=== file: (.+?) ===\n/).slice(1);

    for (let i = 0; i < files.length; i += 2) {
      const header = files[i].trim();
      const content = files[i + 1].replace(/(===\s*)+$/g, "").trimEnd();

      if (!header) continue;

      // Utiliser path.dirname pour gérer correctement la racine
      const dir = path.dirname(header);
      if (dir && dir !== '.') fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(header, content);
      console.log("Fichier généré:", header);
    }

  } catch (err) {
    console.error("Erreur lors de l'appel Gemini API:", err);
  }
}

run();
