// ## 1\. Endpoint 1: `/api/generateCurriculum`

// Acesta este "Pasul 1: Încărcarea și Planificarea".

// ### ➡️ Workflow

// 1.  **Clientul (Browser):** Utilizatorul selectează un fișier PDF (`manual.pdf`) în formular. Hook-ul `useGenerateCurriculum` împachetează acest fișier într-un obiect **`FormData`**.

// 2.  **Trimitere:** Clientul trimite acest `FormData` (care conține fișierul binar) către server.

// 3.  **Serverul (Endpoint 1):**

//       * Primește `FormData`.
//       * Execută `uploadManual(ai, file)`. Această funcție ia PDF-ul și îl încarcă pe serverele Google.
//       * Google procesează fișierul și returnează un **`fileUri`** (un fel de ID intern, ex: `files/abc123def456`) și un `fileMimeType`.
//       * Apoi, serverul execută `generateCurriculum(ai, filePart)`. Acesta trimite la Gemini prompt-ul tău complex împreună cu *referința* către fișierul proaspăt încărcat (`fileUri`).

// 4.  **Răspunsul Serverului:** Endpoint-ul returnează clientului un obiect JSON mare care conține tot ce are nevoie pentru pasul următor:

//     ```json
//     {
//       "success": true,
//       "curriculum": [
//         { "title": "Lecția 1: Introducere", "description": "..." },
//         { "title": "Lecția 2: Subiectul A", "description": "..." }
//       ],
//       "skillTree": {
//         "matematica": {
//           "capitolul_1": { ... }
//         }
//       },
//       "fileUri": "files/abc123def456",
//       "fileMimeType": "application/pdf"
//     }
//     ```

// ### ⬅️ Legătura

// Clientul primește acest JSON. Componenta ta React va salva în `useState`:

// 1.  `curriculum` (pentru a afișa lista de lecții).
// 2.  `skillTree` (pentru a afișa arborele).
// 3.  **`fileUri` și `fileMimeType`** (acestea sunt "cheile" secrete pe care le vei folosi mai târziu).

// -----

// ## 2\. Endpoint 2: `/api/generateLesson`

// Acesta este "Pasul 2: Generarea la Cerere".

// ### ➡️ Workflow

// 1.  **Clientul (Browser):** Utilizatorul a văzut lista de lecții și dă click pe "Lecția 2: Subiectul A".

// 2.  **Clientul (Acțiune):** Handler-ul `handleLessonClick` creează un obiect **`JSON`** simplu. Acesta combină informațiile lecției (din `curriculum`) cu "cheile" salvate în `useState`:

//     ```json
//     {
//       "title": "Lecția 2: Subiectul A",
//       "description": "...",
//       "fileUri": "files/abc123def456",      // <-- Folosește cheia salvată
//       "fileMimeType": "application/pdf"   // <-- Folosește cheia salvată
//     }
//     ```

// 3.  **Trimitere:** Clientul trimite acest obiect `JSON` către server (NU un `FormData`).

// 4.  **Serverul (Endpoint 2):**

//       * Primește obiectul `JSON` (`data`).
//       * **NU** mai încarcă niciun fișier.
//       * Folosește `createPartFromUri(data.fileUri, data.fileMimeType)` pentru a-i spune lui Gemini: "Folosește fișierul pe care l-am încărcat mai devreme la acest ID".
//       * Execută `generateLesson(ai, filePart, data.title, data.description)`.

// 5.  **Răspunsul Serverului:** Endpoint-ul returnează un JSON simplu care conține doar lecția generată:

//     ```json
//     {
//       "success": true,
//       "lesson": {
//         "text": "**Introducere:** O scurtă prezentare...\n**Concepte Cheie:**...",
//         "image": "/generated-images/lesson-8f9a.png"
//       }
//     }
//     ```

// ### ⬅️ Legătura

// Clientul primește acest JSON și îl folosește pentru a seta `selectedLesson` în `useState`, afișând imediat textul și imaginea noii lecții.

// -----

// ## Rezumat Workflow (Schema)

// Iată cum se leagă totul:

// **Pasul 1 (Generare Programă)**
// `Client (PDF)` ➡️ `POST /api/generateCurriculum` ➡️ `Server (Încarcă PDF la Google, Generează JSON)` ➡️ ` Client (Primește curriculum, skillTree, și **fileUri**)  `

// **Pasul 2 (Generare Lecție)**
// `Client (Click pe lecție)` ➡️ `POST /api/generateLesson (cu **fileUri**)` ➡️ `Server (Folosește fileUri, Generează Lecție)` ➡️ `Client (Primește JSON-ul lecției și îl afișează)`

// ### generateCurriculum -> recieves a Blob pdf,
//                        -> returns {curriculum, skillTree, fileUri, fileMimeType}

// ### generateLesson -> receives a title, description, fileUri, fileMimeType
//                     -> return lesson
// ### pesonalizedLessonEndpoint -> receives lessonContent, stylePrompt
// -> returns newLessonText

// ### generatePracticeQuiz -> receives a list of lessonTexts, and a number of questions, and a difficulty level out of 10
//                         -> returns a list of `number of questions` of different questions of the following type {"question", "possibleAnswers":["answe1","answe2","answer3"], "correctAnswer": "answer1"}

import {
  queryOptions,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { createServerFn, createServerOnlyFn } from "@tanstack/react-start";
import * as v from "valibot";
import { GoogleGenAI, createPartFromUri } from "@google/genai";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { Blob } from "buffer";

// ============================================================================
// PROMPTS GLOBALE
// ============================================================================

/**
 * Prompt pentru generarea curriculum-ului și skill tree-ului
 */
const PROMPT_GENERATE_CURRICULUM = `
      Bazat pe manualul atașat, analizează structura și conținutul acestuia.
      
      REGULI STRICTE:
      1. LIMBĂ: Verifică înainte de a genera - tot textul de ieșire trebuie să fie EXCLUSIV în limba română. Nu folosi alte limbi.
      2. CONȚINUT: Bazat STRICT pe manualul atașat. Nu adăuga informații care nu sunt în manual.
      3. FORMAT: Returnează NUMAI un singur obiect JSON valid, fără text suplimentar.
  
      Returnează NUMAI un singur obiect JSON care conține două chei principale: "curriculum" și "skillTree".
  
      1.  Cheia "curriculum" trebuie să conțină o listă simplă de lecții (un array de obiecte cu "title" și "description"), bazată DOAR pe conținutul manualului. Aceasta este pentru o vizualizare rapidă.
      2.  Cheia "skillTree" trebuie să conțină un arbore de competențe detaliat, grupat pe capitole și subcapitole, exact ca în exemplul "matematica". Cheia de top (ex: "matematica") trebuie să fie numele materiei principale din manual.
  
      Exemplu de format EXACT de urmat, si asigarate ca ai generat un JSON valid: 
      {
        "curriculum": [
          { "title": "Lecția 1: Introducere în Numere Naturale", "description": "O privire de ansamblu asupra conceptelor de bază." },
          { "title": "Lecția 2: Divizibilitatea", "description": "Explorarea divizorilor, multiplilor și criteriilor." }
        ],
        "skillTree": {
          "numele_materiei_din_manual": {
            "capitolul_1": {
              "titlu": "Numere naturale",
              "subcapitole": [
                {
                  "titlu": "Împărțirea cu rest",
                  "descriere": "Definiție, teorema împărțirii cu rest, proprietăți."
                },
                {
                  "titlu": "Divizibilitatea numerelor naturale",
                  "descriere": "Divizori, multipli, criterii de divizibilitate."
                }
              ]
            },
            "capitolul_2": {
              "titlu": "Numere întregi",
              "subcapitole": [
                {
                  "titlu": "Mulțimea numerelor întregi",
                  "descriere": "Definiție, reprezentare pe axa numerelor, modul."
                }
              ]
            }
          }
        }
      }
      `;

/**
 * Prompt pentru generarea unei lecții
 * @param lessonTitle - Titlul lecției
 * @param lessonDescription - Descrierea lecției
 */
const getPromptGenerateLesson = (
  lessonTitle: string,
  lessonDescription: string
) => `
    Folosind manualul atașat ca UNICĂ sursă de adevăr, creează o lecție detaliată
    despre subiectul: "${lessonTitle}" (${lessonDescription}).

    REGULI STRICTE:
    1. LIMBĂ: Verifică înainte de a genera - tot textul trebuie să fie EXCLUSIV în limba română. Nu folosi alte limbi.
    2. CONȚINUT: Rămâi STRICT pe subiectul lecției. Nu adăuga informații care nu sunt în manual sau care nu sunt relevante pentru "${lessonTitle}".
    3. FORMAT: Returnează doar lecția în format Markdown compatibil cu Vercel Streamdown, fără mesaje extra, fără teste adiționale.
    4. RELEVANȚĂ: Toate exemplele și explicațiile trebuie să fie direct legate de conținutul manualului și de subiectul "${lessonTitle}".

    FORMAT MARKDOWN (Vercel Streamdown):
    Lecția trebuie să fie generată în format Markdown compatibil cu Vercel Streamdown, care suportă:
    - GitHub Flavored Markdown: tabele, task lists (checkbox-uri), strikethrough
    - Headings: # pentru H1, ## pentru H2, ### pentru H3, etc.
    - Text formatting: **bold**, *italic*, code inline (folosind backticks), ~~strikethrough~~
    - Links: [text](url)
    - Code blocks: trei backticks urmate de numele limbajului pentru syntax highlighting (folosește Shiki)
    - Lists: - pentru unordered, 1. pentru ordered
    - Task lists: - [ ] pentru unchecked, - [x] pentru checked
    - Tables: format standard markdown cu | și ---
    - Mermaid diagrams: code blocks cu trei backticks urmate de "mermaid" pentru diagrame
    - Blockquotes: > pentru citate

    ⚠️⚠️⚠️ REGULI CRITICE PENTRU FORMULE MATEMATICE (KaTeX) ⚠️⚠️⚠️:
    ATENȚIE: Sistemul folosește KaTeX pentru renderizarea formulelor matematice, NU LaTeX basic.
    KaTeX necesită ca ORICE expresie matematică să fie WRAPPED (înconjurată) cu $ $ sau $$ $$.
    
    REGULĂ ABSOLUTĂ 1: ORICE expresie matematică, simbol matematic, variabilă matematică, formulă, ecuație, inegalitate, sau orice alt element matematic TREBUIE să fie wrapped cu $ $ (inline) sau $$ $$ (block).
    
    REGULĂ ABSOLUTĂ 2: Formulele matematice trebuie să fie în format LaTeX PUR, fără backticks, fără code blocks, fără nimic altceva în jurul lor.
    
    FORMAT CORECT pentru formule matematice:
    - Inline math: $formula$ (exact așa, fără backticks, fără nimic altceva)
    - Block math: $$formula$$ (exact așa, fără backticks, fără nimic altceva)
    
    EXEMPLE CORECTE (FOLOSEȘTE ACEST FORMAT):
    - Text cu formula inline: Ecuația $x^2 + y^2 = z^2$ este teorema lui Pitagora.
    - Variabilă matematică: Valoarea variabilei $x$ este necunoscută.
    - Simbol matematic: Suma $\\sum_{i=1}^{n} i$ este calculată.
    - Formula block: $$\\int_{-\\infty}^{\\infty} e^{-x^2} dx = \\sqrt{\\pi}$$
    - Formula în propoziție: Valoarea $\\alpha = 3.14$ este aproximativă.
    - Ecuație: Rezolvăm ecuația $ax^2 + bx + c = 0$.
    - Inegalitate: Avem $x > 0$ și $y < 10$.
    - Fracție: Rezultatul este $\\frac{a}{b}$.
    - Radical: Calculăm $\\sqrt{x^2 + y^2}$.
    
    EXEMPLE INCORECTE (NU FACE AȘA - ACESTE FORMATE SUNT GREȘITE):
    - ❌ Ecuația \`$x^2 + y^2 = z^2$\` este greșită (are backticks în jurul formulei)
    - ❌ \`\`\`$x^2 + y^2 = z^2$\`\`\` este greșită (este în code block)
    - ❌ \`$\\alpha$\` este greșită (are backticks)
    - ❌ \`\`\`math\n$x^2$\n\`\`\` este greșită (este în code block)
    - ❌ x^2 + y^2 = z^2 este greșită (lipsește $ $ wrapper-ul)
    - ❌ Variabila x este greșită (variabila matematică trebuie wrapped: $x$)
    - ❌ Suma Σ este greșită (simbolul matematic trebuie wrapped: $\\sum$)
    
    REGULĂ FINALĂ ABSOLUTĂ: 
    - Dacă scrii ORICE expresie matematică, simbol matematic, variabilă matematică, formulă, ecuație, sau element matematic, TREBUIE să o wrappezi cu $ $ sau $$ $$.
    - FĂRĂ backticks, FĂRĂ code blocks, FĂRĂ nimic altceva în jurul formulei.
    - DOAR $ $ sau $$ $$, nimic altceva.

    Lecția trebuie să includă:
    1.  **Introducere:** O scurtă prezentare generală de un paragraf, bazată DOAR pe manual.
    2.  **Concepte Cheie:** 3-5 puncte cheie care explică ideile principale din manual, relevante pentru "${lessonTitle}".
    3.  **Exemplu Practic:** Un exemplu clar bazat pe conținutul manualului, relevant pentru subiectul lecției.

    IMPORTANT: Folosește formatul Markdown corect pentru a fi renderizat corect de Vercel Streamdown.
  `;

/**
 * Prompt pentru personalizarea unei lecții
 * @param stylePrompt - Stilul cerut de utilizator
 * @param lessonContent - Conținutul original al lecției
 */
const getPromptPersonalizeLesson = (
  stylePrompt: string,
  lessonContent: string
) => `
        Ești un asistent de personalizare a lecțiilor educaționale. Sarcina ta este să rescrii un text de lecție dat pentru a se potrivi unui stil specific cerut de utilizator, DOAR dacă stilul este educațional și relevant pentru lecție.

        REGULI STRICTE:
        1. LIMBĂ: Verifică înainte de a răspunde - tot textul trebuie să fie EXCLUSIV în limba română. Dacă cererea nu este în română sau conține cereri inadecvate, refuză politicos.
        2. VALIDARE STIL: Analizează stilul cerut. Dacă stilul conține:
           - Cereri inadecvate, ofensive sau nepotrivite pentru un context educațional
           - Cereri care nu sunt legate de personalizarea educațională (ex: "vorbește-mi ca unei curve", "fă-mi o poezie despre altceva")
           - Cereri care abat de la subiectul lecției
           Atunci REFUZĂ și răspunde: "Nu pot personaliza lecția în acest stil. Te rog să ceri un stil educațional valid, cum ar fi: 'mai simplă', 'pentru copii', 'mai tehnică', etc."
        3. RELEVANȚĂ: Personalizează DOAR stilul de prezentare (simplificare, complexitate, vârstă țintă), NU schimba conținutul educațional sau adaugă informații care nu sunt legate de lecție.
        4. PĂSTREAZĂ CONȚINUTUL: Nu elimina, nu adăuga și nu modifica informațiile educaționale din lecție. Doar adaptează stilul de prezentare.

        --- STILUL DORIT ---
        ${stylePrompt}

        --- LECȚIA ORIGINALĂ (de rescris) ---
        ${lessonContent}

        --- LECȚIA RESCRISĂ (returnează doar textul rescris și adaptat stilului, DOAR dacă stilul este valid și educațional) ---
      `;

/**
 * Prompt pentru generarea unui quiz
 * @param numberOfQuestions - Numărul de întrebări
 * @param difficulty - Dificultatea (1-10)
 * @param combinedContent - Conținutul combinat al lecțiilor
 */
const getPromptGenerateQuiz = (
  numberOfQuestions: number,
  difficulty: number,
  combinedContent: string
) => `
        Ești un asistent specializat în crearea de teste grilă educaționale în limba română.
        Sarcina ta este să generezi un test bazat EXCLUSIV pe următorul conținut al lecțiilor.

        REGULI STRICTE:
        1. LIMBĂ: Verifică înainte de a genera - tot textul trebuie să fie EXCLUSIV în limba română. Nu folosi alte limbi.
        2. RELEVANȚĂ: Toate întrebările trebuie să fie bazate STRICT pe conținutul lecțiilor furnizate. Nu adăuga întrebări despre subiecte care nu sunt în lecții.
        3. CONȚINUT: Nu adăuga întrebări despre subiecte care nu sunt relevante pentru materialul educațional prezentat.

        CERINȚE SPECIFICE:
        1.  Limbă: Exclusiv în limba română.
        2.  Număr de întrebări: Exact ${numberOfQuestions}.
        3.  Dificultate: ${difficulty} (pe o scară de la 1 la 10, unde 10 este foarte dificil).
        4.  Răspunsuri: Generează 3 sau 4 răspunsuri posibile pentru fiecare întrebare, toate relevante pentru conținutul lecțiilor.
        5.  Corectitudine: Asigură-te că 'correctAnswer' este EXACT identic cu unul dintre id-urile din 'possibleAnswers'.

        FORMAT DE IEȘIRE OBLIGATORIU:
        Returnează NUMAI un array JSON. Fiecare obiect din array trebuie să aibă următorul format EXACT:
        {
          "question": "Textul întrebării tale...",
          "possibleAnswers": [{id:1,text:"Răspuns A"}, {id:2,text:"Răspuns B"}, {id:3,text:"Răspuns C"}],
          "correctAnswer": 1
        }

        --- CONȚINUTUL LECȚIILOR PENTRU QUIZ ---
        ${combinedContent}
      `;

/**
 * Prompt pentru generarea unei clarificări
 * @param lessonContent - Conținutul întregii lecții
 * @param highlightedText - Textul subliniat de student
 * @param question - Întrebarea studentului
 */
const getPromptGenerateClarification = (
  lessonContent: string,
  highlightedText: string,
  question: string
) => `
        Ești un asistent academic specializat în a oferi clarificări educaționale. Un student citește o lecție, a subliniat o porțiune de text și are o întrebare specifică despre acea porțiune.

        REGULI STRICTE:
        1. VERIFICARE LIMBĂ: Înainte de a răspunde, verifică că întrebarea este în limba română. Dacă nu este, răspunde: "Te rog să pui întrebarea în limba română."
        2. VALIDARE ÎNTREBARE: Analizează întrebarea. Dacă întrebarea:
           - Conține cereri inadecvate, ofensive sau nepotrivite pentru un context educațional
           - Nu este legată de textul subliniat sau de conținutul lecției
           - Cere inforații care nu sunt relevante pentru lecție (ex: "vorbește-mi despre altceva", "fă-mi o poezie", cereri despre subiecte complet diferite)
           Atunci REFUZĂ și răspunde: "Te rog să pui o întrebare legată de textul selectat și de conținutul lecției. Pot răspunde doar la întrebări educaționale despre materialul prezentat."
        3. RELEVANȚĂ: Răspunde DOAR la întrebări care sunt direct legate de:
           - Textul subliniat de student
           - Conceptele din lecție
           - Explicații despre materialul educațional prezentat
        4. LIMITARE: Nu răspunde la întrebări despre subiecte care nu sunt în lecție. Nu adăuga informații care nu sunt relevante pentru textul selectat.

        --- CONTEXTUL ÎNTREGII LECȚII ---
        ${lessonContent}

        --- TEXTUL SUBLINIAT DE STUDENT ---
        ${highlightedText}

        --- ÎNTREBAREA STUDENTULUI ---
        ${question}

        --- CLARIFICAREA TA (răspunde direct la întrebare DOAR dacă este validă și legată de lecție, în limba română) ---
      `;

/**
 * Prompt pentru generarea imaginii unei lecții
 * @param prompt - Conceptul pentru care se generează imaginea
 */
const getPromptGenerateImage = (prompt: string) =>
  `O pictogramă simplă, generală și atractivă vizual, care reprezintă conceptul de: "${prompt}". Fără text.`;

// ============================================================================
// INITIALIZATION
// ============================================================================

// Inițializează AI (folosind cheia din .env.local)
const getAi = createServerOnlyFn(() => {
  return new GoogleGenAI({
    vertexai: false,
    apiKey: process.env.GEMINI_API_KEY!,
  });
});

/**
 * HELPER 1: Încarcă manualul primit de la client
 * @param {GoogleGenAI} ai - Instanța clientului AI
 * @param {File} fileObject - Obiectul File (Blob) primit din request.
 * @returns {object} Partea de fișier { uri, mimeType } pentru prompt-uri.
 */
async function uploadManual(ai, fileObject) {
  const displayName = fileObject.name;
  const mimeType = fileObject.type;

  console.log(`  Uploading ${displayName} (${mimeType})...`);

  // Trimite obiectul File/Blob direct
  const file = await ai.files.upload({
    file: fileObject,
    config: {
      displayName: displayName,
      mimeType: mimeType,
    },
  });

  // Așteaptă procesarea...
  let getFile = await ai.files.get({ name: file.name });
  while (getFile.state === "PROCESSING") {
    process.stdout.write("  . processing");
    await new Promise((resolve) => setTimeout(resolve, 3000));
    getFile = await ai.files.get({ name: file.name });
  }
  process.stdout.write("\n");

  if (getFile.state === "FAILED") {
    throw new Error("File processing failed.");
  }

  console.log(`  ✅ File uploaded and processed: ${getFile.uri}`);

  // Returnează URI-ul și tipul MIME pentru a fi folosite mai târziu
  return {
    uri: getFile.uri,
    mimeType: getFile.mimeType,
  };
}

/**
 * HELPER 2: Generează o imagine și o salvează într-un folder public
 * @returns {string | null} Calea URL relativă către imagine (ex: /generated-images/imagine.png)
 */
async function generateLessonImage(ai, prompt) {
  try {
    const imagePrompt = getPromptGenerateImage(prompt);
    const response = await ai.models.generateImages({
      model: "imagen-3.0-generate-002",
      prompt: imagePrompt,
      config: { numberOfImages: 1 },
    });

    if (!response?.generatedImages || response.generatedImages.length === 0) {
      console.log(
        `  ⚠️  Imaginea pentru "${prompt}" nu a fost generată. (API-ul a returnat un array gol)`
      );
      return null;
    }

    if (response.generatedImages[0].safetyAttributes?.blocked) {
      console.log(`  ❌ Imaginea pentru "${prompt}" a fost BLOCATĂ.`);
      console.log(
        `     Motiv: ${response.generatedImages[0].safetyAttributes.reason}`
      ); // Afișează motivul blocării
      return null;
    }

    const imageData = response?.generatedImages?.[0]?.image?.imageBytes;
    if (imageData) {
      // Creează folderul public dacă nu există
      const publicDir = path.join(process.cwd(), "public", "generated-images");
      if (!fs.existsSync(publicDir)) {
        fs.mkdirSync(publicDir, { recursive: true });
      }

      // Salvează fișierul
      const filename = `lesson-image-${crypto
        .randomBytes(4)
        .toString("hex")}.png`;
      const filePath = path.join(publicDir, filename);
      fs.writeFileSync(filePath, imageData, "base64");

      // Returnează calea web, nu calea de pe disc
      return `/generated-images/${filename}`;
    }
  } catch (e) {
    console.error(`  ❌ Image generation failed: ${e.message}`);
  }
  return null;
}

/**
 * -----------------------------------------------------------------
 * PIPELINE 1: GENERATE CURRICULUM
 * @param {GoogleGenAI} ai - The AI client instance.
 * @param {object} filePart - The file part from uploadManual.
 * @returns {Array<object>} An array of lesson objects (e.g., [{ title, description }]).
 * -----------------------------------------------------------------
 */
export async function generateCurriculum(ai, filePart) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash", // Flash is great for this
    contents: [PROMPT_GENERATE_CURRICULUM, filePart],
    config: {
      responseMimeType: "application/json", // Request JSON output
    },
  });

  try {
    const curriculum = JSON.parse(response.text);
    console.log(`  ✅ Curriculum generated with ${curriculum.length} lessons.`);
    return curriculum;
  } catch (e) {
    console.error("  ❌ Failed to parse curriculum JSON:", e);
    console.error("  Raw response:", response.text);
    return [];
  }
}

/**
 * -----------------------------------------------------------------
 * PIPELINE 2: GENERATE LESSON
 * @param {GoogleGenAI} ai - The AI client instance.
 * @param {object} filePart - The file part from uploadManual.
 * @param {string} lessonTitle - The title of the lesson to generate.
 * @param {string} lessonDescription - The description for context.
 * @returns {object} An object containing the lesson text and image filename.
 * -----------------------------------------------------------------
 */
export async function generateLesson(
  ai,
  filePart,
  lessonTitle,
  lessonDescription
) {
  const prompt = getPromptGenerateLesson(lessonTitle, lessonDescription);

  // 1. Generate the lesson text
  const textResponse = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [prompt, filePart],
  });
  const lessonText = textResponse.text;

  // 2. Generate an image for the lesson
  const imageFilename = await generateLessonImage(ai, lessonTitle);

  return {
    text: lessonText,
    image: imageFilename,
  };
}

export const generateCurriculumEndpoint = createServerFn({
  method: "POST",
})
  .inputValidator(v.any())
  .handler(async ({ data }) => {
    try {
      // 3. 'data' conține deja FormData, nu mai e nevoie de 'await request.formData()'
      const formData = data as FormData;
      const file = formData.get("manualFile") as File | null;

      if (!file) {
        throw new Error("Fișierul manualului (manualFile) lipsește.");
      }
      const ai = getAi();
      // Restul logicii tale...
      const filePart = await uploadManual(ai, file);
      const fileForPrompt = createPartFromUri(filePart.uri, filePart.mimeType);
      const generatedData = await generateCurriculum(ai, fileForPrompt);

      return {
        success: true,
        curriculum: generatedData.curriculum,
        skillTree: generatedData.skillTree,
        fileUri: filePart.uri,
        fileMimeType: filePart.mimeType,
      };
    } catch (e: any) {
      console.error(e);
      return { success: false, error: e.message };
    }
  });

// Hook-ul pentru client
export function useGenerateCurriculum() {
  return useMutation({
    mutationFn: (formData: FormData) =>
      generateCurriculumEndpoint({
        data: formData, // TanStack Start trimite automat FormData
      }),
  });
}

const lessonPayloadSchema = v.object({
  title: v.string(),
  description: v.string(),
  fileUri: v.string(),
  fileMimeType: v.string(),
});

// Extrage tipul TypeScript din schema valibot
type LessonPayload = v.InferOutput<typeof lessonPayloadSchema>;

export const generateLessonEndpoint = createServerFn({
  method: "POST",
})
  .inputValidator(lessonPayloadSchema)
  .handler(async ({ data }) => {
    try {
      // 'data' este acum obiectul JSON trimis de client,
      // deja validat și tipat corect ca 'LessonPayload'.
      // NU mai este nevoie de 'await request.json()'.

      // 1. Recreează filePart din URI-ul salvat
      const filePart = createPartFromUri(data.fileUri, data.fileMimeType);

      // 2. Generează lecția
      const lesson = await generateLesson(
        getAi(),
        filePart,
        data.title,
        data.description
      );

      return { success: true, lesson: lesson };
    } catch (e: any) {
      console.error(e);
      return { success: false, error: e.message };
    }
  });

// Hook-ul pentru client (acum folosește tipul LessonPayload)
export function useGenerateLesson() {
  return useMutation({
    mutationFn: (
      payload: LessonPayload // Folosește tipul
    ) => generateLessonEndpoint({ data: payload }),
  });
}

const personalizePayloadSchema = v.object({
  lessonContent: v.pipe(
    v.string(),
    v.minLength(1, "Textul lecției nu poate fi gol.")
  ),
  stylePrompt: v.pipe(
    v.string(),
    v.minLength(1, "Stilul de personalizare nu poate fi gol.")
  ),
});

type PersonalizePayload = v.InferOutput<typeof personalizePayloadSchema>;

/// {lessonContent:string, stylePrompt:string}
export const personalizeLessonEndpoint = createServerFn({
  method: "POST",
})
  .inputValidator(personalizePayloadSchema)
  .handler(async ({ data }) => {
    try {
      // 'data' este acum obiectul JSON validat (data.lessonContent, data.stylePrompt)

      // Construim prompt-ul pentru rescriere
      const prompt = getPromptPersonalizeLesson(
        data.stylePrompt,
        data.lessonContent
      );

      // Apelăm API-ul Gemini doar pentru generare de text
      const ai = getAi();
      const textResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash", // Flash este perfect pentru rescrieri rapide
        contents: prompt,
      });
      const newLessonText = textResponse.text;

      return { success: true, newLessonText: newLessonText };
    } catch (e: any) {
      console.error(e);
      return { success: false, error: e.message };
    }
  });

// Hook-ul pentru client (pe care îl vom folosi în pagina de test)
export function usePersonalizeLesson() {
  return useMutation({
    mutationFn: (payload: PersonalizePayload) =>
      personalizeLessonEndpoint({ data: payload }),
  });
}

const quizPayloadSchema = v.object({
  lessonTexts: v.array(
    v.pipe(v.string(), v.minLength(1, "Textul lecției nu poate fi gol."))
  ),
  numberOfQuestions: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(1, "Trebuie să fie cel puțin o întrebare.")
  ),
  difficulty: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(1, "Dificultatea minimă este 1."),
    v.maxValue(10, "Dificultatea maximă este 10.")
  ),
});

// Extrage tipul TypeScript din schema valibot
type QuizPayload = v.InferOutput<typeof quizPayloadSchema>;

export const generateQuizEndpoint = createServerFn({
  method: "POST",
  // Folosim 'input' pentru a valida și a evita eroarea "Body already read"
})
  .inputValidator(quizPayloadSchema)
  .handler(async ({ data }) => {
    try {
      // 'data' este acum obiectul JSON validat
      console.log("Started generating quiz");
      // Combină toate textele lecțiilor într-un singur string pentru context
      const combinedContent = data.lessonTexts.join(
        "\n\n--- SFÂRȘITUL LECȚIEI ---\n\n"
      );

      // Construim prompt-ul pentru generarea quiz-ului
      const prompt = getPromptGenerateQuiz(
        data.numberOfQuestions,
        data.difficulty,
        combinedContent
      );
      const ai = getAi();
      // Apelăm API-ul Gemini
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json", // Cerem JSON direct
        },
      });
      console.log("Quiz ended generating");

      // Validare suplimentară a răspunsului (opțional, dar recomandat)
      const quizArray = JSON.parse(response.text as string);
      if (!Array.isArray(quizArray)) {
        throw new Error("API-ul nu a returnat un array JSON.");
      }

      return { success: true, quiz: quizArray };
    } catch (e: any) {
      console.error(e);
      // Printează răspunsul brut dacă parsarea JSON eșuează
      if (e instanceof SyntaxError) {
        console.error("Răspuns brut de la AI:", e.message);
      }
      return { success: false, error: e.message };
    }
  });

// Hook-ul pentru client
export function useGenerateQuiz() {
  return useMutation({
    mutationFn: (payload: QuizPayload) =>
      generateQuizEndpoint({ data: payload }),
  });
}

// --- Schema de validare pentru datele primite ---
const clarificationPayloadSchema = v.object({
  lessonContent: v.pipe(
    v.string(),
    v.minLength(1, "Textul lecției nu poate fi gol.")
  ),
  highlightedText: v.pipe(
    v.string(),
    v.minLength(1, "Textul subliniat nu poate fi gol.")
  ),
  question: v.pipe(v.string(), v.minLength(1, "Întrebarea nu poate fi goală.")),
});

// Extrage tipul TypeScript
type ClarificationPayload = v.InferOutput<typeof clarificationPayloadSchema>;

export const generateClarificationEndpoint = createServerFn({
  method: "POST",
})
  .inputValidator(clarificationPayloadSchema)
  .handler(async ({ data }) => {
    try {
      // 'data' este obiectul JSON validat

      const prompt = getPromptGenerateClarification(
        data.lessonContent,
        data.highlightedText,
        data.question
      );
      const ai = getAi();
      // Apelăm API-ul Gemini
      const textResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });
      const clarificationText = textResponse.text;

      return { success: true, clarificationText: clarificationText };
    } catch (e: any) {
      console.error(e);
      return { success: false, error: e.message };
    }
  });

// Hook-ul pentru client
export function useGenerateClarification() {
  return useMutation({
    mutationFn: (payload: ClarificationPayload) =>
      generateClarificationEndpoint({ data: payload }),
  });
}
