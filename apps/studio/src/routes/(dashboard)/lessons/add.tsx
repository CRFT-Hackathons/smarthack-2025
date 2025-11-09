import {
  Accordion,
  Collapsible,
  Frame,
  Heading,
  Table,
  Text,
  Timeline,
} from "@project/ui";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import type React from "react";
import { generateCurriculum } from "~/lib/gemini";

export const Route = createFileRoute("/(dashboard)/lessons/add")({
  component: RouteComponent,
});

// Define the expected shape of the mutation's result
interface MutationSuccessResponse {
  curriculum: Array<{ title: string; description: string }>;
  skillTree: Record<
    string,
    Record<
      string,
      {
        titlu: string;
        subcapitole: Array<{ titlu: string; descriere: string }>;
      }
    >
  >;
}

function RouteComponent() {
  // The mutation now expects the specific success response type
  const mutation = useMutation<MutationSuccessResponse, Error, { data: FormData }>({
    mutationFn: generateCurriculum,
  });

  const data = {
    success: true,
    curriculum: [
      {
        title: "Scrierea și citirea numerelor naturale",
        description: "Introducere în modul de scriere și citire a numerelor naturale.",
      },
      {
        title:
          "Reprezentarea pe axa numerelor. Compararea și ordonarea numerelor naturale; aproximări, estimări",
        description:
          "Abordarea reprezentării, comparării, ordonării și aproximării numerelor naturale.",
      },
      {
        title: "Adunarea numerelor naturale, proprietăți",
        description: "Explorarea operației de adunare și a proprietăților sale.",
      },
      {
        title: "Scăderea numerelor naturale",
        description: "Prezentarea operației de scădere a numerelor naturale.",
      },
      {
        title: "Înmulțirea numerelor naturale, proprietăți",
        description: "Studierea operației de înmulțire și a proprietăților asociate.",
      },
      {
        title: "Factor comun",
        description:
          "Explicarea conceptului de factor comun în operațiile cu numere naturale.",
      },
      {
        title: "Împărțirea cu rest 0 a numerelor naturale",
        description: "Definirea și aplicarea împărțirii exacte a numerelor naturale.",
      },
      {
        title: "Împărțirea cu rest a numerelor naturale",
        description: "Studierea împărțirii cu rest a numerelor naturale.",
      },
      {
        title:
          "Puterea cu exponent natural a unui număr natural. Pătratul unui număr natural",
        description: "Introducere în noțiunile de putere și pătrat perfect.",
      },
      {
        title: "Reguli de calcul cu puteri",
        description: "Prezentarea regulilor fundamentale de calcul cu puteri.",
      },
      {
        title: "Compararea puterilor",
        description: "Metode de comparare a puterilor numerelor naturale.",
      },
      {
        title: "Scrierea în baza 10. Scrierea în baza 2",
        description: "Explorarea sistemelor de numerație zecimal și binar.",
      },
      {
        title:
          "Ordinea efectuării operațiilor; utilizarea parantezelor: rotunde, pătrate și acolade",
        description: "Reguli privind ordinea operațiilor și folosirea parantezelor.",
      },
      {
        title: "Metoda reducerii la unitate",
        description: "Tehnici de rezolvare a problemelor prin reducerea la unitate.",
      },
      {
        title: "Metoda comparației",
        description: "Strategii de rezolvare a problemelor prin comparație.",
      },
      {
        title: "Metoda figurativă",
        description: "Rezolvarea problemelor cu ajutorul reprezentărilor grafice.",
      },
      {
        title: "Metoda mersului invers",
        description: "Tehnici de rezolvare a problemelor prin mers invers.",
      },
      {
        title: "Metoda falsei ipoteze",
        description: "Rezolvarea problemelor prin formularea unei ipoteze false.",
      },
      {
        title: "Divizibilitatea numerelor naturale",
        description: "Introducere în conceptul de divizibilitate.",
      },
      {
        title: "Criterii de divizibilitate",
        description: "Studierea criteriilor de divizibilitate pentru diferite numere.",
      },
      {
        title: "Numere prime. Numere compuse",
        description: "Definirea și identificarea numerelor prime și compuse.",
      },
      {
        title: "Fracții ordinare. Fracții echivalente. Procente",
        description: "Introducere în fracții ordinare, echivalente și procente.",
      },
      {
        title:
          "Compararea fracțiilor cu același numitor/numărător. Reprezentarea fracțiilor ordinare pe axa numerelor",
        description: "Metode de comparare și reprezentare a fracțiilor ordinare.",
      },
      {
        title: "Introducerea și scoaterea întregilor dintr-o fracție",
        description: "Tehnici de manipulare a fracțiilor și numerelor mixte.",
      },
      {
        title:
          "Cel mai mare divizor comun a două numere naturale. Amplificarea și simplificarea fracțiilor. Fracții ireductibile",
        description: "Calculul CMMDC și simplificarea fracțiilor.",
      },
      {
        title:
          "Cel mai mic multiplu comun a două numere naturale. Aducerea fracțiilor la un numitor comun",
        description: "Calculul CMMMC și aducerea fracțiilor la numitor comun.",
      },
      {
        title: "Adunarea și scăderea fracțiilor",
        description: "Efectuarea adunărilor și scăderilor cu fracții.",
      },
      {
        title: "Înmulțirea fracțiilor",
        description: "Explicarea operației de înmulțire a fracțiilor.",
      },
      {
        title: "Împărțirea fracțiilor ordinare",
        description: "Explicarea operației de împărțire a fracțiilor ordinare.",
      },
      {
        title: "Puterea cu exponent natural a unei fracții ordinare",
        description: "Introducere în ridicarea la putere a fracțiilor ordinare.",
      },
      {
        title: "Fracții/procente dintr-un număr natural sau dintr-o fracție ordinară",
        description:
          "Calcularea fracțiilor și procentelor dintr-un număr sau o altă fracție.",
      },
      {
        title:
          "Fracții zecimale; scrierea fracțiilor ordinare cu numitori puteri ale lui 10 sub forma de fracții zecimale; transformarea unei fracții zecimale cu un număr finit de zecimale nenule în fracție ordinară",
        description: "Introducere în fracțiile zecimale și transformările aferente.",
      },
      {
        title:
          "Aproximări; compararea, ordonarea și reprezentarea pe axa numerelor a unor fracții zecimale cu un număr finit de zecimale nenule",
        description:
          "Aproximarea, compararea și reprezentarea fracțiilor zecimale pe axă.",
      },
      {
        title:
          "Adunarea și scăderea fracțiilor zecimale cu un număr finit de zecimale nenule",
        description: "Efectuarea adunărilor și scăderilor cu fracții zecimale.",
      },
      {
        title: "Înmulțirea fracțiilor zecimale cu un număr finit de zecimale nenule",
        description: "Explicarea operației de înmulțire a fracțiilor zecimale.",
      },
      {
        title:
          "Împărțirea a două numere naturale cu rezultat fracție zecimală; aplicație: media aritmetică a două sau mai multe numere naturale; transformarea unei fracții ordinare într-o fracție zecimală; periodicitate",
        description:
          "Împărțirea numerelor, media aritmetică și periodicitatea fracțiilor zecimale.",
      },
      {
        title:
          "Împărțirea unei fracții zecimale cu un număr finit de zecimale nenule la un număr natural nenul; împărțirea a două fracții zecimale cu un număr finit de zecimale nenule. Transformarea unei fracții zecimale periodice în fracție ordinară",
        description:
          "Tehnici avansate de împărțire a fracțiilor zecimale și transformarea celor periodice.",
      },
      {
        title:
          "Număr rațional pozitiv; ordinea efectuării operațiilor cu numere raționale pozitive",
        description: "Introducere în numerele raționale pozitive și ordinea operațiilor.",
      },
      {
        title:
          "Metode aritmetice pentru rezolvarea problemelor cu fracții în care intervin și unități de măsură pentru lungime, arie, volum, capacitate, masă, timp și unități monetare",
        description:
          "Aplicarea metodelor aritmetice în probleme cu fracții și unități de măsură.",
      },
      {
        title:
          "Probleme de organizare a datelor. Frecvență. Grafice cu bare. Grafice cu linii. Media unui set de date statistice",
        description: "Analiza și reprezentarea datelor statistice.",
      },
      {
        title: "Punct, dreaptă, plan, semiplan, semidreaptă, segment de dreaptă",
        description: "Definirea și proprietățile elementelor fundamentale de geometrie.",
      },
      {
        title:
          "Pozițiile relative ale unui punct față de o dreaptă. Puncte coliniare. Pozițiile relative a două drepte: drepte concurente, drepte paralele",
        description: "Studiul pozițiilor relative în geometrie.",
      },
      {
        title: "Lungimea unui segment. Distanța dintre două puncte. Segmente congruente",
        description: "Măsurarea și compararea segmentelor.",
      },
      {
        title: "Mijlocul unui segment. Simetricul unui punct față de un punct",
        description: "Noțiuni de mijloc de segment și simetrie punctuală.",
      },
      {
        title:
          "Unghi: definiție, notații, elemente. Interiorul unui unghi, exteriorul unui unghi",
        description:
          "Definirea și elementele unghiului, precum și pozițiile punctelor față de un unghi.",
      },
      {
        title:
          "Măsura unui unghi. Unghiuri congruente (măsurarea și construcția cu raportorul)",
        description: "Măsurarea și construcția unghiurilor congruente.",
      },
      {
        title: "Clasificarea unghiurilor. Calcule cu măsuri de unghiuri",
        description: "Tipuri de unghiuri și operații cu măsuri unghiulare.",
      },
      {
        title: "Figuri congruente. Axa de simetrie",
        description: "Studiul figurilor congruente și al axei de simetrie.",
      },
      {
        title: "Unități de măsură pentru lungime. Perimetrul",
        description:
          "Introducere în unitățile de măsură pentru lungime și calculul perimetrului.",
      },
      {
        title: "Unități de măsură pentru arie. Aplicații: aria pătratului/dreptunghiului",
        description:
          "Unități de măsură pentru arie și calculul ariilor de pătrat/dreptunghi.",
      },
      {
        title:
          "Unități de măsură pentru volum. Volumul cubului și al paralelipipedului dreptunghic",
        description: "Unități de măsură pentru volum și calculul volumelor.",
      },
    ],
    skillTree: {
      Matematică: {
        "UNITATEA 1": {
          titlu: "Operații cu numere naturale",
          subcapitole: [
            {
              titlu: "Scrierea și citirea numerelor naturale",
              descriere:
                "Studiul sistemului de numerație zecimal, clase și ordine, descompunerea zecimală, numere pare/impare, șirul numerelor naturale.",
            },
            {
              titlu:
                "Reprezentarea pe axa numerelor. Compararea și ordonarea numerelor naturale; aproximări, estimări",
              descriere:
                "Abordarea reprezentării numerelor pe axa, comparării și ordonării, precum și a conceptelor de aproximare, rotunjire și estimare.",
            },
            {
              titlu: "Adunarea numerelor naturale, proprietăți",
              descriere:
                "Noțiuni introductive despre adunare, proprietăți (comutativitate, asociativitate, element neutru), și legătura cu relațiile de egalitate/inegalitate.",
            },
            {
              titlu: "Scăderea numerelor naturale",
              descriere:
                "Noțiuni introductive despre scădere, proba adunării și scăderii, și legătura cu relațiile de egalitate/inegalitate.",
            },
            {
              titlu: "Înmulțirea numerelor naturale, proprietăți",
              descriere:
                "Noțiuni introductive despre înmulțire, factori, produs, proprietăți (comutativitate, asociativitate, element neutru, distributivitate) și legătura cu egalități/inegalități.",
            },
            {
              titlu: "Factor comun",
              descriere:
                "Definiția și utilizarea factorului comun pentru simplificarea calculelor.",
            },
            {
              titlu: "Împărțirea cu rest 0 a numerelor naturale",
              descriere:
                "Noțiuni introductive despre împărțirea exactă, deîmpărțit, împărțitor, cât, proba împărțirii și legătura cu egalități/inegalități.",
            },
            {
              titlu: "Împărțirea cu rest a numerelor naturale",
              descriere:
                "Definirea împărțirii cu rest, teorema împărțirii cu rest, deîmpărțit, împărțitor, cât, rest.",
            },
            {
              titlu:
                "Puterea cu exponent natural a unui număr natural. Pătratul unui număr natural",
              descriere:
                "Introducere în puteri, bază, exponent, ultima cifră a puterii, pătratul unui număr natural și pătrate perfecte.",
            },
            {
              titlu: "Reguli de calcul cu puteri",
              descriere:
                "Înmulțirea/împărțirea puterilor cu aceeași bază, puterea unei puteri, puterea unui produs/cât.",
            },
            {
              titlu: "Compararea puterilor",
              descriere:
                "Metode de comparare a puterilor cu aceeași bază sau același exponent, sau cu baze și exponenți diferiți.",
            },
            {
              titlu: "Scrierea în baza 10. Scrierea în baza 2",
              descriere:
                "Noțiuni introductive despre scrierea numerelor în baza 10 (sistemul zecimal) și în baza 2 (sistemul binar).",
            },
            {
              titlu:
                "Ordinea efectuării operațiilor; utilizarea parantezelor: rotunde, pătrate și acolade",
              descriere:
                "Reguli privind ordinea operațiilor de ordinul I, II, III și utilizarea parantezelor rotunde, pătrate și acolade.",
            },
          ],
        },
        "UNITATEA 2": {
          titlu: "Metode aritmetice de rezolvare a problemelor",
          subcapitole: [
            {
              titlu: "Metoda reducerii la unitate",
              descriere:
                "Algoritmul de rezolvare a problemelor prin reducerea la unitate, distingând cazurile de mărimi direct/invers proporționale.",
            },
            {
              titlu: "Metoda comparației",
              descriere:
                "Algoritmul de rezolvare a problemelor prin comparație, eliminarea unei necunoscute prin scădere (metoda reducerii) sau prin înlocuire (metoda substituției).",
            },
            {
              titlu: "Metoda figurativă",
              descriere:
                "Metoda grafică de transpunere a situațiilor reale în limbaj matematic, utilizată pentru a afla numere când se cunosc suma și diferența, suma și câtul, sau diferența și câtul lor, inclusiv folosind simboluri.",
            },
            {
              titlu: "Metoda mersului invers",
              descriere:
                "Algoritmul de rezolvare a problemelor în care datele depind unele de altele succesiv, utilizând operații inverse.",
            },
            {
              titlu: "Metoda falsei ipoteze",
              descriere:
                "Algoritmul de rezolvare prin presupunerea că toate mărimile sunt de același fel și compararea rezultatului cu datele problemei.",
            },
          ],
        },
        "UNITATEA 3": {
          titlu: "Divizibilitatea numerelor naturale",
          subcapitole: [
            {
              titlu: "Divizibilitatea numerelor naturale",
              descriere:
                "Definirea noțiunilor de divizor, multiplu, divizori comuni și multipli comuni.",
            },
            {
              titlu: "Criterii de divizibilitate",
              descriere:
                "Studierea criteriilor de divizibilitate cu 2, 5, 10, 10^n, 3 și 9.",
            },
            {
              titlu: "Numere prime. Numere compuse",
              descriere:
                "Definirea numerelor prime și compuse, și metode de recunoaștere a acestora.",
            },
          ],
        },
        "UNITATEA 4": {
          titlu: "Fracții ordinare",
          subcapitole: [
            {
              titlu: "Fracții ordinare. Fracții echivalente. Procente",
              descriere:
                "Definirea fracțiilor ordinare, subunitare, echiunitare, supraunitare, procente și fracții echivalente.",
            },
            {
              titlu:
                "Compararea fracțiilor cu același numitor/numărător. Reprezentarea fracțiilor ordinare pe axa numerelor",
              descriere:
                "Metode de comparare a fracțiilor cu același numitor/numărător și reprezentarea lor pe axa numerelor.",
            },
            {
              titlu: "Introducerea și scoaterea întregilor dintr-o fracție",
              descriere:
                "Operațiile de introducere și scoatere a întregilor dintr-o fracție, inclusiv numere mixte.",
            },
            {
              titlu:
                "Cel mai mare divizor comun a două numere naturale. Amplificarea și simplificarea fracțiilor. Fracții ireductibile",
              descriere:
                "Definirea CMMDC, amplificarea și simplificarea fracțiilor, și noțiunea de fracții ireductibile.",
            },
            {
              titlu:
                "Cel mai mic multiplu comun a două numere naturale. Aducerea fracțiilor la un numitor comun",
              descriere:
                "Definirea CMMMC și metoda de aducere a fracțiilor la un numitor comun.",
            },
            {
              titlu: "Adunarea și scăderea fracțiilor",
              descriere:
                "Adunarea și scăderea fracțiilor cu același numitor și cu numitori diferiți.",
            },
            {
              titlu: "Înmulțirea fracțiilor",
              descriere:
                "Înmulțirea unui număr natural cu o fracție ordinară și înmulțirea a două fracții ordinare.",
            },
            {
              titlu: "Împărțirea fracțiilor ordinare",
              descriere:
                "Inversa unei fracții ordinare și împărțirea a două fracții ordinare.",
            },
            {
              titlu: "Puterea cu exponent natural a unei fracții ordinare",
              descriere:
                "Ridicarea la putere a unei fracții ordinare și reguli de calcul cu puteri de fracții.",
            },
            {
              titlu:
                "Fracții/procente dintr-un număr natural sau dintr-o fracție ordinară",
              descriere:
                "Aflarea unei fracții/procente dintr-un număr natural sau dintr-o fracție ordinară.",
            },
          ],
        },
        "UNITATEA 5": {
          titlu: "Fracții zecimale",
          subcapitole: [
            {
              titlu:
                "Fracții zecimale; scrierea fracțiilor ordinare cu numitori puteri ale lui 10 sub forma de fracții zecimale; transformarea unei fracții zecimale cu un număr finit de zecimale nenule în fracție ordinară",
              descriere:
                "Introducere în fracțiile zecimale, transformarea fracțiilor ordinare în zecimale și invers.",
            },
            {
              titlu:
                "Aproximări; compararea, ordonarea și reprezentarea pe axa numerelor a unor fracții zecimale cu un număr finit de zecimale nenule",
              descriere:
                "Aproximarea, compararea, ordonarea și reprezentarea fracțiilor zecimale pe axa numerelor, rotunjiri și estimări.",
            },
            {
              titlu:
                "Adunarea și scăderea fracțiilor zecimale cu un număr finit de zecimale nenule",
              descriere:
                "Efectuarea adunărilor și scăderilor cu fracții zecimale finite.",
            },
            {
              titlu:
                "Înmulțirea fracțiilor zecimale cu un număr finit de zecimale nenule",
              descriere:
                "Înmulțirea unei fracții zecimale cu o putere a lui 10, cu un număr natural și cu o altă fracție zecimală.",
            },
            {
              titlu:
                "Împărțirea a două numere naturale cu rezultat fracție zecimală; aplicație: media aritmetică a două sau mai multe numere naturale; transformarea unei fracții ordinare într-o fracție zecimală; periodicitate",
              descriere:
                "Împărțirea numerelor naturale cu rezultat zecimal, media aritmetică și conceptul de periodicitate.",
            },
            {
              titlu:
                "Împărțirea unei fracții zecimale cu un număr finit de zecimale nenule la un număr natural nenul; împărțirea a două fracții zecimale cu un număr finit de zecimale nenule. Transformarea unei fracții zecimale periodice în fracție ordinară",
              descriere:
                "Împărțirea fracțiilor zecimale la numere naturale, împărțirea a două fracții zecimale și transformarea fracțiilor zecimale periodice în fracții ordinare.",
            },
            {
              titlu:
                "Număr rațional pozitiv; ordinea efectuării operațiilor cu numere raționale pozitive",
              descriere:
                "Definirea numărului rațional pozitiv și reguli privind ordinea efectuării operațiilor.",
            },
            {
              titlu:
                "Metode aritmetice pentru rezolvarea problemelor cu fracții în care intervin și unități de măsură pentru lungime, arie, volum, capacitate, masă, timp și unități monetare",
              descriere:
                "Aplicarea metodelor aritmetice (reducerea la unitate, comparația, figurativă, mersul invers, falsa ipoteză) în probleme cu fracții și unități de măsură.",
            },
            {
              titlu:
                "Probleme de organizare a datelor. Frecvență. Grafice cu bare. Grafice cu linii. Media unui set de date statistice",
              descriere:
                "Organizarea și colectarea datelor statistice, frecvența, grafice cu bare și linii, media unui set de date statistice.",
            },
          ],
        },
        "UNITATEA 6": {
          titlu: "Elemente de geometrie și unități de măsură",
          subcapitole: [
            {
              titlu: "Punct, dreaptă, plan, semiplan, semidreaptă, segment de dreaptă",
              descriere:
                "Definirea și proprietățile elementelor fundamentale de geometrie.",
            },
            {
              titlu:
                "Pozițiile relative ale unui punct față de o dreaptă. Puncte coliniare. Pozițiile relative a două drepte: drepte concurente, drepte paralele",
              descriere:
                "Studiul pozițiilor relative ale punctelor față de drepte și ale dreptelor între ele (identice, concurente, paralele), și axioma dreptei.",
            },
            {
              titlu:
                "Lungimea unui segment. Distanța dintre două puncte. Segmente congruente",
              descriere:
                "Definirea lungimii unui segment, distanței dintre puncte, segmente congruente și proprietățile relației de congruență.",
            },
            {
              titlu: "Mijlocul unui segment. Simetricul unui punct față de un punct",
              descriere:
                "Definirea mijlocului unui segment și simetricul unui punct față de un punct, inclusiv construcții.",
            },
            {
              titlu:
                "Unghi: definiție, notații, elemente. Interiorul unui unghi, exteriorul unui unghi",
              descriere:
                "Definirea unghiului, vârfului, laturilor, notațiilor și a pozițiilor relative ale unui punct față de un unghi.",
            },
            {
              titlu:
                "Măsura unui unghi. Unghiuri congruente (măsurarea și construcția cu raportorul)",
              descriere:
                "Definirea măsurii unui unghi, unghiurilor congruente și proprietăților lor, inclusiv măsurarea și construcția cu raportorul.",
            },
            {
              titlu: "Clasificarea unghiurilor. Calcule cu măsuri de unghiuri",
              descriere:
                "Clasificarea unghiurilor (ascuțit, drept, obtuz, nul, alungit) și efectuarea operațiilor (adunare, scădere, înmulțire, împărțire) cu măsuri de unghiuri.",
            },
            {
              titlu: "Figuri congruente. Axa de simetrie",
              descriere:
                "Definirea figurilor congruente, axei de simetrie și a figurilor simetrice.",
            },
            {
              titlu: "Unități de măsură pentru lungime. Perimetrul",
              descriere:
                "Multiplii și submultiplii metrului, transformarea unităților de măsură pentru lungime și calculul perimetrului.",
            },
            {
              titlu:
                "Unități de măsură pentru arie. Aplicații: aria pătratului/dreptunghiului",
              descriere:
                "Multiplii și submultiplii metrului pătrat, transformarea unităților de măsură pentru arie și aplicații (aria pătratului/dreptunghiului).",
            },
            {
              titlu:
                "Unități de măsură pentru volum. Volumul cubului și al paralelipipedului dreptunghic",
              descriere:
                "Unități de măsură pentru volum, volumul cubului și al paralelipipedului dreptunghic, și relația dintre volum și capacitate.",
            },
          ],
        },
      },
    },
    fileUri: "https://generativelanguage.googleapis.com/v1beta/files/oti6patqrw39",
    fileMimeType: "application/pdf",
  } satisfies MutationSuccessResponse;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutation.mutate({ data: new FormData(e.currentTarget) });
  };

  return (
    <div className="space-y-4">
      <Frame.Root>
        <Frame.Header>
          <Heading size="3xl" weight="plus">
            Generează Programă din Manual
          </Heading>
          <Frame.Description>
            Încarcă un fișier (.pdf, .txt) pentru a genera automat o programă școlară și
            un arbore de competențe.
          </Frame.Description>
        </Frame.Header>
        <Frame.Panel>
          <form onSubmit={handleSubmit} className="flex items-center gap-4">
            <div>
              <label htmlFor="manualFile">Fișier Manual:</label>
              <input
                type="file"
                id="manualFile"
                name="manualFile"
                accept=".pdf,.txt"
                required
                style={{ marginLeft: "0.5rem" }}
              />
            </div>
            <button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Se generează..." : "Generează Programă"}
            </button>
          </form>
        </Frame.Panel>
      </Frame.Root>

      {mutation.isPending && <Text>Se încarcă, vă rugăm așteptați...</Text>}
      {mutation.isError && (
        <Text className="text-danger-11">Eroare: {mutation.error.message}</Text>
      )}

      {data && (
        <div className="space-y-6">
          {/* Render the 'curriculum' array */}
          {/*<Frame.Root>
            <Frame.Header>
              <Heading size="2xl" weight="plus">
                Rezumatul Programei
              </Heading>
            </Frame.Header>
            <Frame.Panel>
              <Table.Root>
                <Table.Header>
                  <Table.Row>
                    <Table.Head>Titlu</Table.Head>
                    <Table.Head>Descriere</Table.Head>
                  </Table.Row>
                </Table.Header>
                <Table.Body>
                  {data.curriculum.map((item, index) => (
                    <Table.Row key={index}>
                      <Table.Cell>{item.title}</Table.Cell>
                      <Table.Cell>{item.description}</Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Root>
            </Frame.Panel>
          </Frame.Root>*/}

          {/* Render the 'skillTree' record */}
          <Frame.Root>
            <Frame.Header>
              <Heading size="2xl" weight="plus">
                Arborele de Competențe
              </Heading>
            </Frame.Header>
            <Frame.Panel className="space-y-6">
              {Object.entries(data.skillTree).map(([subjectKey, units]) => (
                <div key={subjectKey}>
                  <Heading size="xl" weight="plus" className="mb-4">
                    {subjectKey}
                  </Heading>

                  <Accordion.Root>
                    {Object.entries(units).map(([unitKey, unitContent]) => (
                      <Accordion.Item key={unitKey} value={unitKey}>
                        <Accordion.Trigger>
                          {unitKey}: {unitContent.titlu}
                        </Accordion.Trigger>
                        <Accordion.Panel>
                          <Timeline.Root>
                            {unitContent.subcapitole.map((sub, subIdx) => (
                              <Timeline.Item key={subIdx} step={subIdx}>
                                <Timeline.Header>
                                  <Timeline.Separator />
                                  <Timeline.Title>{sub.titlu}</Timeline.Title>
                                  <Timeline.Indicator />
                                </Timeline.Header>
                                <Timeline.Content>{sub.descriere}</Timeline.Content>
                              </Timeline.Item>
                            ))}
                          </Timeline.Root>
                        </Accordion.Panel>
                      </Accordion.Item>
                    ))}
                  </Accordion.Root>

                  {/*<Timeline.Root>
                    {Object.entries(units).map(([unitKey, unitContent], idx) => (
                      <Timeline.Item key={unitKey} step={idx}>
                        <Timeline.Header>
                          <Timeline.Separator />
                          <Timeline.Title>
                            {unitKey}: {unitContent.titlu}
                          </Timeline.Title>
                          <Timeline.Indicator />
                        </Timeline.Header>
                        <Timeline.Content>
                          <Timeline.Root>
                            {unitContent.subcapitole.map((sub, subIdx) => (
                              <Timeline.Item key={subIdx} step={subIdx}>
                                <Timeline.Header>
                                  <Timeline.Separator />
                                  <Timeline.Title>{sub.titlu}</Timeline.Title>
                                  <Timeline.Indicator />
                                </Timeline.Header>
                                <Timeline.Content>{sub.descriere}</Timeline.Content>
                              </Timeline.Item>
                            ))}
                          </Timeline.Root>
                        </Timeline.Content>
                      </Timeline.Item>
                    ))}
                  </Timeline.Root>*/}
                </div>
              ))}
            </Frame.Panel>
          </Frame.Root>
        </div>
      )}

      {mutation.isPending && <Text>Se încarcă, vă rugăm așteptați...</Text>}
      {mutation.isError && (
        <Text className="text-danger-11">Eroare: {mutation.error.message}</Text>
      )}
    </div>
  );
}
