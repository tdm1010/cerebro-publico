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
- **You couldn’t upload an outside file and ask about it**: It was a limit of the tool. The questions stayed on the data already prepared.
- **A customer sees another’s data**: Security by row was part of the design from the data itself, and not something added on the screen.

## Result
The project was formally closed. I have no measurement of how much it was used, so I don’t give a figure.

## What I learned
For a tool to understand the question, first you have to teach it how the business talks.

## Tools
Amazon QuickSight · Amazon Q · AWS IAM

## See also
- [[finops-dashboards-on-aws|FinOps Dashboards on AWS]]
- [[e-commerce-data-lake|E-commerce Data Lake]]
- [[pharmacy-data-platform|Pharmacy Data Platform]]
- [[sales-data-warehouse|Sales Data Warehouse]]
- [[sales-counter-copilot|Sales Counter Copilot]]
