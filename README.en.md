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
| `lib/`, `api/chat.js` | What the AI can do, with its rules, and the function that connects it. |
| `guardadas/` | Questions already answered and checked, for when there is no AI. |

## How it answers

1. **About me.** Claude reads every note on each question and answers in short messages, like a chat. Code also points it to the notes closest to the question. A note can have `claves`: other ways to ask the same thing. Anything the notes don't have is never made up.
2. **Lakehouse Analyst.** Claude checks the tables and writes the SQL. The database runs it and denies the columns your role can't see. The table comes straight from the query.
3. **Dr. Alba.** It searches health notes and the full texts of official sources, a catalog of 96 real over-the-counter products under their generic names, and invented branches. The catalog removes what clashes with allergies, age or conditions, and a check in code stops any dose.
4. **Moré AI.** It writes the explanation and only says which verses to cite. The page adds the text from the Reina-Valera 1909.

## Run it

It needs Node 24.

| Command | What for |
|---|---|
| `npm install` | Installs the Anthropic SDK, the only dependency |
| `npm run datos` | Creates the three databases in `datos/` |
| `npm run cerebro` | Builds the index from the notes |
| `npm run prueba` | Runs the tests |
| `node herramientas/guarda.js` | Checks the saved questions against the data |

On Vercel, connect the repo and add `ANTHROPIC_API_KEY`. With `ANTHROPIC_API_KEY_RESPALDO`, from another workspace with its own cap, it keeps answering with a cheaper model once the first one reaches its limit. Optional: `MODELO`, `ORIGENES` (which pages may use it), `POR_MINUTO`, `POR_PERSONA`, `POR_HORA` and `POR_DIA`.

## Abuse limits

It only answers my page, only about these four topics and only short messages. There are limits per person, hour, day and question, a per-address limit in the Vercel firewall and, last, a monthly spend cap on the Anthropic account: when it is reached, the AI rests and the page keeps working with its saved answers.

## Privacy

There are no clients, internal documents or personal data. Companies, customers, patients, branches and every figure are invented. Well-known brands are only context: their numbers are not real and there is no relationship with them. Health texts are courtesy of MedlinePlus from the National Library of Medicine, and of NIDDK; medicine warnings come from openFDA and CIMA (AEMPS), checked on December 25, 2026. None of them endorses this page. The code doesn't store or log what you write; the message goes to Anthropic so it can be answered.
