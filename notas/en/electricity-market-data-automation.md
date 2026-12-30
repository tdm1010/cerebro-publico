---
id: electricity-market-data-automation
tipo: proyecto
titulo: Electricity Market Data Automation
resumen: Data that collects itself
claves: electricity, market, data, datos, mercado, electrico, mayorista, wholesale, collect, juntar, bots, robots, document, documentos, creation, crear, scraping, web, rutina, routine, billing, facturacion
origen: pagina
---

# Electricity Market Data Automation

## What it is
Mexico’s wholesale electricity market has its own information system. I built the bots that collect its data and looked after the databases. From there came the reports, the documents and the billing. I did it at Bravos Energía.

## The challenge
The market publishes offers, prices and account statements every day. Downloading them by hand takes time and lends itself to mistakes.

## What I did
- I built bots that go into the market’s system at set times and download the information.
- I looked after the database where it is stored, with its history.
- I wrote the rules that join the market with the company’s operation.
- I automated reports, documents and billing from that same database.

## Architecture, step by step
1. **On schedule**
   - The bots go in (Python): At set times, with no one having to remember. Next: The market’s system.
   - The market’s system (Offers and prices): Where the information of Mexico’s electricity market is published every day. Next: The history is saved.
2. **Order**
   - The history is saved (SQL Server): The market publishes the day. The database keeps all of them. Next: The rules, next to the data.
   - The rules, next to the data (T-SQL): They join what comes from the market with the company’s operation. Next: Reports, Documents and billing, Forecasts.
3. **What comes out by itself**
   - Reports (Daily, weekly and monthly): For the companies that take part in the market.
   - Documents and billing: They are filled in with what is already in the database.
   - Forecasts (Python + R): They learn from the same history.

## Why it is built this way
With its own history, the same data serves for reports, billing and forecasts. If it were only downloaded, it would be lost the next day.

## What was decided and why
- **A database of our own, and not only files**: It gives you history, and with history you can report and forecast.

## Result
Daily, weekly and monthly reports came out of the same place, and that history fed the forecasts.

## Tools
Python · SQL

## See also
- [[usdm-clinical-study-pipeline|USDM Clinical Study Pipeline]]
- [[smart-meter-lakehouse|Smart Meter Lakehouse]]
- [[global-financial-lakehouse|Global Financial Lakehouse]]
- [[contact-center-data-platform|Contact Center Data Platform]]
- [[one-version-of-the-truth|One Version of the Truth]]
