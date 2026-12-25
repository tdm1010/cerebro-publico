# My public brain

[Español](README.md) · [Open the page](https://tdm1010.github.io)

This is where my personal page answers from: plain-text notes joined by links, three demos with invented data and a small function that talks to Claude.

## What is inside

| Folder | What it is |
|---|---|
| `notas/es`, `notas/en` | My projects, architectures, lessons and skills. Open them with Obsidian or any editor. |
| `salud/fichas.txt` | Health notes in my own words, from public sources (MedlinePlus, CDC, NIDDK), with links. In Spanish. |
| `herramientas/empresas.js` | Creates three invented companies: an online store, a pharmacy chain and a testing clinic. |
| `lib/`, `api/chat.js` | What the AI can do, with its rules, and the function that connects it. |
| `guardadas/` | Questions already answered and checked, for when there is no AI. |

## How it answers

1. **About me.** Code finds the notes closest to the question and Claude answers from them. If the notes don't have it, it says so.
2. **Lakehouse Analyst.** Claude checks the tables and writes the SQL. The database runs it and denies the columns your role can't see. The table comes straight from the query.
3. **Dr. Alba.** It searches health notes, an invented catalog and invented branches. The catalog removes what clashes with allergies or age, and a check in code stops any dose.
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

There are no clients, internal documents or personal data. Companies, patients, products and branches are invented. The code doesn't store or log what you write; the message goes to Anthropic so it can be answered.
