import { createPartFromUri, GoogleGenAI } from "@google/genai";
import { createServerFn, createServerOnlyFn } from "@tanstack/react-start";
import * as v from "valibot";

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

function getPromptGenerateLesson(lessonTitle: string, lessonDescription: string) {
  return `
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
}

function getPromptGenerateQuiz(
  numberOfQuestions: number,
  difficulty: number,
  combinedContent: string,
) {
  return `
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
}

const getPromptGenerateClarification = (
  lessonContent: string,
  highlightedText: string,
  question: string,
) => {
  return `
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
};

const getAi = createServerOnlyFn(() => {
  return new GoogleGenAI({
    vertexai: false,
    apiKey: process.env["GEMINI_API_KEY"]!,
  });
});

type Agent = ReturnType<typeof getAi>;

async function uploadManual(ai: Agent, fileObject: File) {
  console.log(`  Uploading ${fileObject.name} (${fileObject.type})...`);

  const file = await ai.files.upload({
    file: fileObject,
    config: {
      displayName: fileObject.name,
      mimeType: fileObject.type,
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

export const generateCurriculum = createServerFn({
  method: "POST",
})
  .inputValidator(v.any())
  .handler(async ({ data }) => {
    const formData = data as FormData;
    const file = formData.get("manualFile") as File | null;

    if (!file) {
      throw new Error("Fișierul manualului (manualFile) lipsește.");
    }
    const ai = getAi();
    const filePart = await uploadManual(ai, file);
    const fileForPrompt = createPartFromUri(filePart.uri, filePart.mimeType);

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [PROMPT_GENERATE_CURRICULUM, fileForPrompt],
      config: {
        responseMimeType: "application/json",
      },
    });

    try {
      const curriculum = JSON.parse(response.text);
      console.log(`  ✅ Curriculum generated with ${curriculum.length} lessons.`);
      return {
        success: true,
        curriculum: curriculum.curriculum,
        skillTree: curriculum.skillTree,
        fileUri: filePart.uri,
        fileMimeType: filePart.mimeType,
      };
    } catch (e) {
      console.error("  ❌ Failed to parse curriculum JSON:", e);
      console.error("  Raw response:", response.text);
      return [];
    }
  });

export const generateLesson = createServerFn({ method: "POST" })
  .inputValidator(
    v.object({
      title: v.string(),
      description: v.string(),
      fileUri: v.string(),
      fileMimeType: v.string(),
    }),
  )
  .handler(async ({ data }) => {
    try {
      const filePart = createPartFromUri(data.fileUri, data.fileMimeType);
      const prompt = getPromptGenerateLesson(data.title, data.description);

      const ai = getAi();
      const textResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [prompt, filePart],
      });
      const lessonText = textResponse.text;

      return {
        success: true,
        lesson: {
          text: lessonText,
        },
      };
    } catch (e) {
      console.error(e);
      return { success: false, error: e.message };
    }
  });
