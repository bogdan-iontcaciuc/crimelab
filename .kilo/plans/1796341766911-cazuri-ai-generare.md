# Plan: Cazuri tab — 3 dificultăți, cazuri generate de AI, memorie suspecți

## Context
Frontend React/Vite (`src/`), `json-server` (port 3001, `db.json`) pentru date, server Express + Groq (port 3002, `server/`) pentru IA.
- `src/pages/Cases.jsx` listează 3 cazuri predefinite din `db.json`; `CaseCard` afișează `DOSAR #001` etc. Dificultăți: `Ușor`/`Mediu`/`Dificil`.
- `src/pages/Investigation.jsx` încarcă caz/probe/suspecți/cronologie de la endpoint-urile json-server.
- `src/pages/Interrogation.jsx` apelează `POST /api/interrogate`; suspecții au profile + `CASE_SECRETS` (`server/caseSecrets.mjs`).
- `src/pages/FinalAccusation.jsx` validează împotriva `CASE_SOLUTIONS`/`CASE_EXPLANATIONS` hardcodate (ID-uri 1–3).
- `server/suspectProfiles.mjs`: personalități per suspecț.

## Cerințe utilizator
1. Tabul "Cazuri" nu mai afișează cazuri predefinite "Dosar #001"; doar 3 butoane de dificultate: `Usor`, `Mediu`, `Greu`.
2. IA generează povestea, probele, suspecții și cronologia la cerere.
3. Fiecare suspecț are memorie (unde a fost, când, ce faceva) disponibilă în timpul interogării.
4. Persistență: POST la endpoint-urile json-server (confirmat de utilizator).

## Decizii de design
- `Cazuri`: înlocuiește lista de cazuri cu 3 butoane (`Usor`, `Mediu`, `Greu`). Click → `POST /api/generate-case` pe serverul IA (Groq) care returnează caz + probe + suspecți (fiecare cu `memorie`) + cronologie + `solutionSuspectId`.
- Datele generate se POST-ează la json-server (`/cases`, `/evidence`, `/suspects`, `/timeline`) → ID-uri stable → navigare la `/investigation/:id`. `Investigation`/`Interogation`/`FinalAccusation` rămân neschimbate la nivel de încărcare dată.
- Câmp `memorie` pe suspecț: generat de IA, stocat cu suspecțul, injectat în promptul de interogare pentru reamintire consistentă (încrucișat cu istoricul localStorage existant).
- Redenumire `Dificil` → `Greu` peste tot (Cases filtră/sortare, `CaseCard`, `AdminCases`, `db.json`).
- Soluție + explicație pentru cazurile generate: stocate server-side în `server/generatedSolutions.json` (cheiate de `caseId`, neexpuse frontend). `/api/accusation` validează împotriva acestuia. Scorare adaptată generic (fără ID-uri de probe hardcodate).
- Cazurile predefinite rămân în `db.json` (date păstrate); `Cazuri` pur și simplu nu le listează. `AdminCases` neschimbat.

## Task-uri implementare
1. `server/index.mjs`: adaugă `POST /api/generate-case` — Groq generează caz complet (titlu, descriere, locație, victimă, dificultate) + `evidence[]` + `suspects[]` (fiecare cu `name`,`description`,`alibi`,`statement`,`memorie`) + `timeline[]` + `solutionSuspectId`. Salvează soluția în `server/generatedSolutions.json`.
2. `server/index.mjs`: modify `POST /api/accusation` — dacă `caseId` are soluție în `generatedSolutions.json`, `correct = suspectId === solutionSuspectId`; altfel fallback `CASE_SOLUTIONS`. Scorare generică (fără `required` hardcodat).
3. `src/pages/Cases.jsx`: înlocuiește lista/grid cu 3 butoane de dificultate; click trimite `POST /api/generate-case`, POST-ează rezultatele la json-server, navighează la `/investigation/:idNou`. Pastră filtrare/sortare pentru cazuri existente (opțional).
4. `src/pages/Interrogation.jsx`: injecție `suspect.memorie` în sistem-prompt (în `buildSuspectPrompt` echivalent pe frontend nu există — promptul este construiț server-side; asigură-te că `memorie` ajunge la suspect trimis la `/api/interrogate` sau este citit de server din db.json).
5. `server/suspectProfiles.mjs`: neschimbat (personalități existente); opțional extinde cu memorie dacă cazurile generate au profile noi.
6. `db.json` + `server/`: redenumește `Dificil` → `Greu` (cases, filtering, sorting, CaseCard, AdminCases).
7. `src/styles/cases.css`: asigură stiluri pentru butoanele de dificultate (înlocuiește grid-ul de cazuri sau adaugă secțiune).

## Validare
- `npm run dev` (vite) + `npm run server` (json-server 3001) + `npm run ai` (Express 3002).
- Click pe fiecare dificultate → caz generat → redirecționează la investigație; probe/suspecți/cronologie se încarcă.
- Interogare: suspecțul referă consistent detaliile din `memorie` (unde/când/ce faceva).
- Acuzare finală returnează verdict/corectitate pentru caz generat.
- Lint/build: `npm run build` (vite build) fără erori.

## Riscuri
- `generatedSolutions.json` se pierdere la restart server dacă nu e scris pe disk (folosi `writeFileSync` persistență).
- ID-uri generate de json-server sunt numerice ca stringuri; `FinalAccusation` folosește `String(id)` — compatibil.
- `CASE_EXPLANATIONS` hardcodat nu se aplică cazurilor generate — se omit explanations pentru cele noi sau se generează via IA.

## Deschis
- Nicio decizie rămaise deschisă (persistență confirmată: json-server POST).
