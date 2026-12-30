---
id: every-channel-one-case
tipo: proyecto
titulo: Every Channel, One Case
resumen: A proposal: the customer doesn’t repeat their story
claves: channels, canales, channel, canal, omnichannel, omnicanal, case, expediente, whatsapp, voice, voz, email, correo, web, connect, lex, salesforce, kendra, opensearch, contact, center, fintech, credit, credito, customer, service, atencion
origen: pagina
---

# Every Channel, One Case

## What it is
In a credit fintech, WhatsApp, calls, email and the website each lived separately. The customer repeated their story and nobody saw the whole case. The team proposed joining them in a single record. It was a proposal: it wasn’t built. Dates: 2025.

## The challenge
Each channel kept its own part of the conversation. To know what had happened with a customer, someone had to look in several places.

## What I did
- The team proposed one module per channel, all with the same logic behind them.
- We made every contact end up in the same case.
- We kept the calls simple: a menu with the phone keys, without a robot that talks.
- We prepared a simpler version, without the search engine, to lower the cost.

## Architecture, step by step
It is a design: it was not built.
1. **How they arrive**
   - WhatsApp (Twilio + Amazon Lex): It understands what the person wants before passing it on. Next: Decides what to do.
   - Calls (Amazon Connect): A menu with the phone keys. The recording is saved. Next: Decides what to do.
   - Email and website (Amazon SES + API Gateway): Each email or form also opens or continues a case. Next: Decides what to do.
2. **One logic**
   - Decides what to do (AWS Lambda): The rules are written once, for all the channels. Next: Prepares the answer, The complete record.
   - Prepares the answer (Bedrock + search engine): It looks in the company’s documents before writing.
3. **A single case**
   - The complete record (Salesforce): The whole story of the customer, from any channel. Next: Where each one is, They see everything.
   - Where each one is (DynamoDB): The status of each conversation.
4. **The service**
   - They see everything: Whoever answers already knows what happened before.

## Across the whole system
- Each channel can be added or removed
- A simpler version, without the search engine

## Why it is built this way
Each channel has its own door, but there is only one record. That way a new channel is added without splitting the story again.

## What was decided and why
- **One module per channel, with common logic**: Each channel has its own way of talking. What is done with the case is the same for all of them.
- **Calls with a menu of keys**: A robot that talks was left out. The menu is simpler, and the recording is saved.
- **A version without the search engine**: To start with less cost.

## What could fail and how the design handles it
- **The customer repeats their story**: All the channels write in the same case, so whoever answers sees what came before.
- **The cost of searching documents**: The search engine was planned as a part that can be removed, without losing the channels or the case.

## Result
It stayed as a proposal and didn’t go ahead. There are no results, because it wasn’t built.

## What I learned
Adding channels is easy. What matters is that they all write in the same place.

## Tools
Amazon Connect · Amazon Lex · Amazon Bedrock · Amazon Kendra · Amazon OpenSearch · Amazon SES · Salesforce · DynamoDB

## See also
- [[data-architecture-for-biopharma|Data Architecture for Biopharma]]
- [[data-lake-assessment-for-energy|Data Lake Assessment for Energy]]
- [[ml-platform-for-virus-images|ML Platform for Virus Images]]
- [[point-of-sale-that-works-offline|Point of Sale that Works Offline]]
- [[orderly-platform-shutdown|Orderly Platform Shutdown]]
- [[stock-referee|Stock Referee]]
