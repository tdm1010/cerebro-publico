---
id: tender-reader
tipo: proyecto
titulo: Tender Reader
resumen: A proposal: from hours of reading to a daily summary
claves: tender, tenders, licitacion, licitaciones, pliego, pliegos, bid, bids, concurso, insurance, seguros, textract, ocr, summary, resumen, sharepoint, deadline, plazo, read, documents, leer, documentos
origen: pagina
---

# Tender Reader

## What it is
In an insurance firm, reading each tender took from a few hours to a whole day. While one was being read, others expired. I was the consultant on the proposal for a system that finds them, reads them and delivers a summary every day. It was a proposal: it wasn’t built. Dates: 2026.

## The challenge
The reading depended on a technical director, and the deadlines kept running in the meantime.

## What I did
- I took part as the consultant on the proposal.
- We proposed two readings of the same document, so that one catches the mistakes of the other.
- We decided not to use agents or a document search engine, because the task didn’t need them.
- We left alone the automation that the company already had.

## Architecture, step by step
It is a design: it was not built.
1. **Search**
   - Looks for new tenders (EventBridge + Lambda): It checks the public source by itself and remembers the ones it already saw. Next: Keeps the original.
   - Brings the documents (AppFlow + SharePoint): From the folder where the company already keeps them. Next: Keeps the original.
2. **Prepare**
   - Keeps the original (Amazon S3): Encrypted and with its versions. Next: Everything to PDF.
   - Everything to PDF (AWS Lambda): It separates by type and converts the Word files. Next: Pulls out text and tables.
3. **Read twice**
   - Pulls out text and tables (Amazon Textract): First reading: what the document says, just as it is. Next: Understands and checks.
   - Understands and checks (Claude + Bedrock): Second reading: it also sees the image of the first pages, organizes the data and checks it. Next: Saves the key data.
4. **Deliver**
   - Saves the key data (Aurora PostgreSQL): With a record of each run. Next: The summary of the day.
   - The summary of the day (Amazon SES + Slack): It arrives where the team already is. There is no new screen.

## Across the whole system
- A rescue queue and alarms in each stage
- Everything as code (AWS CDK)

## Why it is built this way
The questions about a tender are always the same. That is why a fixed path is enough, cheaper and easier to check than an agent.

## What was decided and why
- **Read the same document twice**: One tool pulls out the text and the tables. The AI also sees the image of the first pages and checks that they match.
- **No agents and no document search engine**: The questions are always the same. One well-written request, with its versions saved, is enough and easier to check.
- **Lambda, and not containers with Fargate**: Because of the cost. A tool to coordinate steps would come in only if the volume grew.
- **Don’t touch what already worked**: The company had its own automation, and the system was designed next to it.

## What could fail and how the design handles it
- **Tables inside other tables**: They are easy to misread. That is one of the mistakes the second reading looks for.
- **Scanned documents**: They were left out of the scope of the proposal.
- **A stage fails and nobody notices**: Each stage has a separate queue for what failed, and an alarm.

## Result
It stayed as a proposal. The goal was to go from hours to minutes, with a level of accuracy agreed with the company. There are no measured results.

## What I learned
Not everything needs an agent. If one well-written request is enough, the rest is cost.

## Tools
Amazon Textract · Amazon Bedrock · AWS Lambda · Amazon S3 · Amazon EventBridge · Amazon AppFlow · DynamoDB · Aurora PostgreSQL · Amazon SES · AWS CDK

## See also
- [[more-ai-bible-assistant|Moré AI Bible Assistant]]
- [[whatsapp-health-agent|WhatsApp Health Agent]]
- [[rag-for-complex-documents|RAG for Complex Documents]]
- [[children-s-health-assistant|Children’s Health Assistant]]
- [[ai-search-review-for-education|AI Search Review for Education]]
- [[air-waybills-to-customs|Air Waybills to Customs]]
