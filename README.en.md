# My public brain

[Español](README.md) · [Open the page](https://tdm1010.github.io) · [LinkedIn](https://www.linkedin.com/in/tomas-diaz-mancilla/) · [My GitHub profile](https://github.com/tdm1010)

This is where my personal page answers from: plain-text notes joined by links, three demos with invented data and a small function that talks to Claude.

## What is inside

| Folder | What it is |
|---|---|
| `notas/es`, `notas/en` | My projects, architectures, lessons and skills. Open them with Obsidian or any editor. |
| `detalles/` | The technical side of each project that doesn't fit on the page. `herramientas/importar.js` adds it to its note. |
| `salud/fuentes.json` | Full text of 222 health pages from MedlinePlus (National Library of Medicine) and NIDDK, in Spanish. Public domain; refreshed with `herramientas/fuentes.js`. |
| `salud/medicinas.json` | Where each medicine’s warnings come from: its official label in openFDA (US FDA, public domain) or, if not sold there, in CIMA (AEMPS, Spain). Refreshed with `herramientas/medicinas.js`, which also flags a product missing a warning. |
| `salud/fichas.txt` | Health notes in my own words, from public sources (MedlinePlus, CDC, NIDDK), with links. In Spanish. |
| `datos/*.db` | Three sample companies: an online store, a pharmacy chain and a testing clinic. Products, medicines and machines are well known; sales, customers, patients and prices were made up by a program with a fixed seed. |
| `docs/` | [How it works](docs/como-funciona.md), with its diagrams (in Spanish). |
| `agentes/` | Each agent’s instructions, and the board with its model and limits. |
| `lib/`, `api/` | What the AI can do, with its rules, and the function that connects it. |
| `guardadas/` | Questions already answered and checked, for when there is no AI. |

## How it answers

<!-- diagrama: api/chat.js, lib/modos.js, vercel.json | 740c548538 -->
```mermaid
flowchart LR
  accTitle: My public brain
  accDescr: The page sends the question to a function on Vercel. The function searches the notes and data, talks to Claude, checks the answer and returns it in parts.
  p["My page"] -->|"question"| f["AI function"]
  f -->|"answer in parts"| p
  f -->|"searches and queries"| d[("Notes, sample databases<br/>and health sources")]
  f <-->|"talks"| c["Claude"]
  f --> r["Checker in code:<br/>figures, permissions, doses"]
  r --> f
```

The full explanation, with one diagram per part, is in **[How it works](docs/como-funciona.md)** (in Spanish). In short:

1. **About me.** The agent always sees a summary of all my projects and opens in full the notes that fit the question best. Code compares every figure and every project with the notes before anything goes out. Anything the notes don't have is never made up.
2. **Lakehouse Analyst.** Claude checks the tables and writes the SQL. The database runs it and denies the columns your role can't see. The table comes straight from the query.
3. **Dr. Alba.** It searches health notes and the full texts of official sources, a catalog of 96 real over-the-counter products under their generic names, and invented branches. The catalog removes what clashes with allergies, age or conditions, and a check in code stops any dose.
4. **Moré AI.** It writes the explanation and only says which verses to cite. The page adds the text from the Reina-Valera 1909.

## Run it

It needs Node 24.

| Command | What for |
|---|---|
| `npm install` | Installs the Anthropic SDK and the Vercel storage SDK |
| `npm run cerebro` | Builds the index from the notes |
| `npm run prueba` | Runs the tests |
| `node herramientas/documenta.js` | Refreshes the diagrams and says which ones to review |
| `node herramientas/guarda.js` | Checks the saved questions against the data |

On Vercel, connect the repo and add `ANTHROPIC_API_KEY`. With `ANTHROPIC_API_KEY_RESPALDO`, from another workspace with its own cap, it keeps answering once the first one reaches its limit. `ORIGENES` says which pages may use it. To keep the questions, connect a Vercel Blob store and set `REGISTRO=1`. The model and the limits are not variables: they live in `agentes/control.json`.

## Abuse limits

It only answers my page, only about these four topics and only short messages. There are limits per person, hour, day and question, a per-address limit in the Vercel firewall and, last, a monthly spend cap on the Anthropic account: when it is reached, the AI rests and the page keeps working with its saved answers.

## Privacy

There are no clients, internal documents or personal data. Companies, customers, patients, branches and every figure are invented. Well-known brands are only context: their numbers are not real and there is no relationship with them. Health texts are courtesy of MedlinePlus from the National Library of Medicine, and of NIDDK; medicine warnings come from openFDA and CIMA (AEMPS), checked on December 25, 2026. None of them endorses this page.

Your message goes to Anthropic so it can be answered. Questions to the agent and to the analyst are kept for 90 days in a private store, without name or address, to correct and improve the answers; for the agent, a summary of its answer is kept too. For Dr. Alba and Moré AI the text is never kept.
