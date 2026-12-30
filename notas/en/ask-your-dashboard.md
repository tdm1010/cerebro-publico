---
id: ask-your-dashboard
tipo: proyecto
titulo: Ask Your Dashboard
resumen: Each customer asks in their own words and sees only their data
claves: ask, pregunta, preguntale, dashboard, tablero, embedded, embebido, incrustado, quicksight, amazon, q, natural, language, lenguaje, natural, row, level, security, seguridad, por, fila, voice, analytics, analitica, de, voz, self, service, autoservicio, customers
origen: pagina
---

# Ask Your Dashboard

## What it is
A voice analytics company wanted its customers to ask about their data in their own words, without leaving its application. I led the project to bring the dashboard and the questions together, with each customer separated from the rest. Dates: 2025 – 2026.

## Project facts
- **Market**: Voice analytics
- **Company**: A company that analyzes calls for its business customers
- **Type of work**: Project formally closed
- **My role**: I led the project
- **Size**: Three planned phases and two applications: a test one and the company’s own
- **Who it helps**: Any software company whose customers keep asking for one more report

## The challenge
Without this, each new question ended up as a new dashboard. And with many customers in the same application, none of them should see another’s data.

## What I did
- I led the project.
- We planned a dictionary with the names, synonyms and context of the business.
- We put the separation between customers in the data, row by row.
- We set the order: first a test application and then the company’s own.

## Architecture, step by step
1. **The data**
   - Data already prepared (QuickSight): Clean and organized before anyone asks. Next: Each customer, their rows.
   - Each customer, their rows (Row-level security): The limit is in the data. It applies to the dashboard and to the questions. Next: How the business talks.
2. **The language**
   - How the business talks (Amazon Q): Names, synonyms and context, to understand a question written by a person. Next: Opens the right view.
3. **The access**
   - Opens the right view (AWS IAM + scripts): The scripts create the access of each person and generate their view. Next: Dashboard and questions.
4. **The application**
   - Dashboard and questions (Embedded QuickSight): Inside the company’s own application, without going to another tool. Next: The customer asks.
   - The customer asks: In their own words, without knowing how the data is stored.

## Why it is built this way
If the separation were on the screen, a well-asked question could go around it. In the data, the limit is the same whatever is asked.

## What was decided and why
- **The separation, in the data**: Each row says whose it is. That way the limit is the same for the dashboard and for the questions.
- **Teach the vocabulary before asking**: The tool receives names, synonyms and context, because customers don’t talk like a database.
- **First in a test application**: It was planned to try it there before taking it to the company’s application.

## What went wrong and how it was solved
- **You couldn’t upload an outside file and ask about it**: It was a limit of the tool. That is why the questions work on data already prepared, with the vocabulary of the business.
- **A customer sees another’s data**: Security by row was part of the design from the data itself, and not something added on the screen.

## Result
The project was formally closed, with the separation between customers in the data itself, row by row.

## Numbers
- **3** planned phases
- **2** applications: the test one first, then the company’s

## What I learned
For a tool to understand the question, first you have to teach it how the business talks.

## Three phases, one question each
| Phase | What is done | Question it answers |
|---|---|---|
| 1. Embed | Access scripts and a test application | Does it open inside another application? |
| 2. Data | Review the data and add business context | Does each user see only their rows? |
| 3. Final tests | Ask real questions on data with context | Does it answer well, and fast enough? |

## What you can ask and what you can’t
| What the customer wants | Included? | Detail |
|---|---|---|
| Ask in their own words | Yes | On data that is already prepared |
| Get a chart as the answer | Yes | It is created with the question |
| Be guided to explore more | Yes | With suggested questions |
| Upload their own file and ask | No | A limit of the tool |
| Have messy data cleaned | No | Preparing the data was outside this project |

## In more detail
- **One question, step by step**: This was the plan. A customer signs in to the application they already use. Behind it, a script confirms who they are and asks for a view just for them. They type a question. The tool looks up the words in the business vocabulary, reads only that customer’s rows and answers with a chart.
- **Why a test application first**: Embedding mixes two kinds of problems: sign-in and data. In an empty application, if the view doesn’t open, the fault is in the access. Once that works, a later error comes from the data or the vocabulary. That way nobody looks in the wrong place.
- **How the separation would be tested**: The test plan was written per user. The same question is asked with different accounts, and each one must get only its own rows. Looking at the dashboard isn’t enough, because a typed question can ask for something no chart shows. Both paths have to be tested.
- **The part people forget: cost and users**: The work also included a script that calculates what the tool costs and another one to remove users. They aren’t visible to the customer. But with many people coming in through another application, someone has to know what is being spent and who no longer needs access.
- **The next step: limits per customer**: The recommended next step is to set limits per customer: how many questions, how much space and how many dashboards each one can use. It is a business decision as much as a technical one. Without limits, a single very active customer can use up what everyone shares.

## Tools
Amazon QuickSight · Amazon Q · AWS IAM

## See also
- [[finops-dashboards-on-aws|FinOps Dashboards on AWS]]
- [[e-commerce-data-lake|E-commerce Data Lake]]
- [[pharmacy-data-platform|Pharmacy Data Platform]]
- [[sales-data-warehouse|Sales Data Warehouse]]
- [[sales-counter-copilot|Sales Counter Copilot]]
