import { Button, Dialog, Heading, Text } from "@project/ui";
import { useMutation } from "@tanstack/react-query";
import { Streamdown } from "streamdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";

import { generateLesson } from "~/lib/gemini";
import { sleep } from "~/lib/sleep";
import React from "react";

interface Subchapter {
  titlu: string;
  descriere: string;
}

interface GenerateLessonModalProps {
  subchapter: Subchapter | null;
  fileInfo: { uri: string; mimeType: string } | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onLessonGenerated?: (subchapterTitle: string) => void;
}

export function GenerateLessonModal({
  subchapter,
  fileInfo,
  isOpen,
  onOpenChange,
  onLessonGenerated,
}: GenerateLessonModalProps) {
  const lessonMutation = useMutation({
    mutationFn: async () => {
      await sleep(3000);
      return {
        success: true,
        lesson: {
          text: data,
        },
      };
    },
    onSuccess: (data) => {
      if (data.success && subchapter && onLessonGenerated) {
        onLessonGenerated(subchapter.titlu);
      }
    },
  });

  const handleGenerateLesson = async () => {
    if (!subchapter || !fileInfo) return;
    console.debug({ subchapter, fileInfo });
    lessonMutation.mutate({
      data: {
        title: subchapter.titlu,
        description: subchapter.descriere,
        fileUri: fileInfo.uri,
        fileMimeType: fileInfo.mimeType,
      },
    });
  };

  // Reset mutation state when modal is closed
  React.useEffect(() => {
    if (!isOpen) {
      lessonMutation.reset();
    }
  }, [isOpen, lessonMutation]);

  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Popup className="sm:max-w-2xl">
        <Dialog.Header>
          <Dialog.Title>Generate Lesson: {subchapter?.titlu}</Dialog.Title>
          <Dialog.Description>
            Confirm that you want to generate a lesson for this subchapter.
          </Dialog.Description>
        </Dialog.Header>

        {lessonMutation.isIdle && (
          <Dialog.Footer>
            <Dialog.Close render={<Button variant="secondary" />}>Cancel</Dialog.Close>
            <Button onClick={handleGenerateLesson}>Generate</Button>
          </Dialog.Footer>
        )}

        {lessonMutation.isPending && <Text>Generating lesson...</Text>}
        {lessonMutation.isError && (
          <Text className="text-danger-11">Error: {lessonMutation.error.message}</Text>
        )}
        {lessonMutation.isSuccess && lessonMutation.data.success && (
          <div className="mt-4 space-y-2">
            <Heading size="md">Generated Lesson Content:</Heading>
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <Streamdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                {lessonMutation.data.lesson.text}
                {/*{lessonMutation.data.lesson.text}*/}
              </Streamdown>
              {/*<Streamdown>
                </Streamdown>*/}
            </div>
          </div>
        )}
      </Dialog.Popup>
    </Dialog.Root>
  );
}

const data =
  "# Reprezentarea pe axa numerelor. Compararea și ordonarea numerelor naturale; aproximări, estimări\n\n## Introducere\n\nAceastă lecție explorează modul în care numerele naturale sunt vizualizate și înțelese prin reprezentarea lor pe o axă numerică. Vom învăța cum să comparăm și să ordonăm aceste numere, precum și să aplicăm concepte practice de aproximare, rotunjire și estimare, instrumente esențiale în viața de zi cu zi.\n\n## Concepte Cheie\n\n1. **Axa Numerelor:** O axă a numerelor este o dreaptă pe care se fixează un punct numit *origine*, un sens de parcurgere de la stânga la dreapta (sens pozitiv, indicat de o săgeată) și un segment numit *unitate de măsură*. Fiecărui număr natural îi corespunde un punct pe axă, numărul respectiv fiind *coordonata punctului*. Originea are coordonata $0$ (zero).\n \n Exemplu de reprezentare pe axa numerelor:\n \n ```\n O A B C D E\n <---|---|---|---|---|---|---> unitatea de măsură\n 0 1 2 3 4 5\n ```\n \n * Punctul $O$ are coordonata $0$.\n * Punctul $A$ are coordonata $1$.\n * Punctul $D$ are coordonata $4$.\n\n2. **Compararea Numerelor Naturale:**\n * Dintre două numere naturale cu un număr diferit de cifre, este mai mare numărul care are mai multe cifre.\n * Dintre două numere naturale care au același număr de cifre, numărul mai mare este cel la care întâlnim prima cifră mai mare când comparăm cifrele de același ordin de la stânga la dreapta.\n * Semnele folosite în compararea numerelor sunt: $=, <, >, \\le, \\ge$.\n \n Exemple:\n * $546 < 1 \\, 234$, deoarece $1 \\, 234$ are $4$ cifre, iar $546$ are $3$ cifre.\n * $123 < 193$, deoarece numerele au același număr de cifre și $2 < 9$.\n\n3. **Aproximări (prin lipsă, prin adaos și rotunjire):** Atunci când, în locul unui număr natural dat, utilizăm un alt număr apropiat de el, spunem că am folosit o aproximare a numărului respectiv.\n * **Aproximarea prin lipsă** a unui număr natural la un anumit ordin (zecilor, sutelor, miilor etc.) este cel mai mare număr natural format numai din zeci (sute, mii etc.) mai mic sau egal cu numărul respectiv.\n * **Aproximarea prin adaos** a unui număr natural la un anumit ordin (zecilor, sutelor, miilor etc.) este cel mai mic număr natural format numai din zeci (sute, mii etc.) strict mai mare decât numărul respectiv.\n * **Rotunjirea** unui număr natural la un anumit ordin este aproximarea (prin lipsă sau prin adaos) la ordinul considerat cel mai apropiat de numărul respectiv. Dacă cele două aproximări sunt la fel de apropiate de număr, pentru rotunjire se ia în considerare aproximarea prin adaos.\n \n Exemplu de aproximări și rotunjiri pentru numărul $2 \\, 537$:\n \n | Numărul | Lipsă (zeci) | Adaos (zeci) | Rotunjire (zeci) | Lipsă (sute) | Adaos (sute) | Rotunjire (sute) |\n | :------ | :----------- | :----------- | :--------------- | :----------- | :------------ | :--------------- |\n | $2 \\, 537$ | $2 \\, 530$ | $2 \\, 540$ | $2 \\, 540$ | $2 \\, 500$ | $2 \\, 600$ | $2 \\, 500$ |\n\n4. **Estimări:** A estima înseamnă a evalua cu aproximație, a aprecia mărimea sau valoarea, pe baza unor date incomplete. Estimarea are un rol informativ și este utilizată în planificarea diferitelor activități, dar nu corespunde întotdeauna adevărului matematic. O estimare bună se apropie, în timp, de realitate.\n\n## Exemplu Practic\n\n### Reprezentarea și compararea pe axa numerelor\n\nHoria și Ioana se antrenează pe o pistă de $50$ de metri. După plecarea din punctul $O$, marcat pe pistă cu $0$ metri, la un moment dat, Horia se află la marcajul de $25$ de metri, iar Ioana la marcajul de $16$ metri. Cine este mai aproape de START și cine este mai aproape de FINIȘ?\n\n**Rezolvare:**\nPutem reprezenta pozițiile pe o axă a numerelor:\n```\nSTART FINIȘ\n<---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|--->\n 0 m 10 m 20 m 30 m 40 m 50 m\n (Ioana) (Horia)\n```\nPoziția Ioanei este la $16$ m.\nPoziția lui Horia este la $25$ m.\n\nPentru a stabili cine este mai aproape de START ($0$ m), comparăm distanțele față de $0$:\n$16 < 25$, deci Ioana este mai aproape de START.\n\nPentru a stabili cine este mai aproape de FINIȘ ($50$ m), calculăm distanța fiecăruia până la $50$ m:\n* Distanța Ioanei până la FINIȘ: $50 - 16 = 34$ m.\n* Distanța lui Horia până la FINIȘ: $50 - 25 = 25$ m.\nComparăm aceste distanțe: $25 < 34$, deci Horia este mai aproape de FINIȘ.\n\n### Aproximări și estimări\n\nPrețul unui kilogram de mere în luna iulie este de $7$ lei. Având în vedere că în toamnă intră pe piață noua recoltă, o firmă de băuturi răcoritoare estimează că în luna septembrie prețul unui kilogram de mere va fi mai mic cu $2$ lei. În toamnă, prețul unui kilogram de mere a fost de $4$ lei.\n\nA fost utilă estimarea?\n\n**Rezolvare:**\nEstimarea inițială a firmei a fost că prețul va fi $7 - 2 = 5$ lei.\nPrețul real în toamnă a fost $4$ lei.\n\nEstimarea a fost utilă, cu toate că aceasta nu a coincis întocmai realității. Din dorința de a avea un buget pentru achiziționarea unei cantități mari de mere, estimarea a ajutat, apropiindu-se de prețul corect. În acest caz, estimarea de $5$ lei a fost o aproximare prin adaos față de prețul real de $4$ lei.";
