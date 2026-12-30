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
In a credit fintech, WhatsApp, calls, email and the website each lived separately. The customer repeated their story and nobody saw the whole case. The team proposed joining them in a single record. Dates: 2025.

## Project facts
- **Market**: Consumer lending
- **Company**: A credit fintech that serves customers on several channels
- **Type of work**: Architecture proposal
- **My role**: The team made the proposal
- **Size**: Four channels sized for 100,000 text exchanges and 10,000 call minutes a month, as an assumption
- **Who it helps**: Any company whose customers write, call and email about the same matter

## The challenge
Each channel kept its own part of the conversation. To know what had happened with a customer, someone had to look in several places.

## What I did
- The team proposed one module per channel, all with the same logic behind them.
- We made every contact end up in the same case.
- We kept the calls simple: a menu with the phone keys, without a robot that talks.
- We prepared a simpler version, without the search engine, to lower the cost.

## Architecture, step by step
It is an architecture design.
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
An architecture proposal where any contact, from any channel, ends up in the same case. The document search, the most expensive part, can be added later.

## Numbers
- **4** channels into one case
- **~3/4** of WhatsApp’s estimated cloud cost was the search engine
- **1 year** call recordings would be kept

## What I learned
Adding channels is easy. What matters is that they all write in the same place.

## What each channel does alone
| Channel | On its own | With a person |
|---|---|---|
| WhatsApp | Understands the request, sends documents, updates the case | When a rule says so |
| Phone | Gives balance, status and follow-up from a key menu | Transfers to the right queue |
| Email | Works out what it is about and opens the case | The attachments are already in the case |
| Web form | Opens the case with the data filled in | Starts with everything written down |

## The full version against the simple one
| What | Full | Simple |
|---|---|---|
| Understands free text | Yes | Yes |
| Opens and updates the case | Yes | Yes |
| Passes to a person | Yes | Yes |
| Answers by searching company documents | Yes | No |
| Fixed monthly cost | High: the search engine is always on | Low |

## In more detail
- **One customer, three channels**: This is how it was meant to work. A customer asks on WhatsApp and a case opens. The next day they email a document, and it is added to that case. Then they call, and whoever answers sees both things. Nobody asks them to start over.
- **Why the search engine could be removed**: In the estimate, the document search was about three quarters of the monthly cloud cost of the WhatsApp channel. It charges for being on, not for each question. So it was drawn as a separate part: the company could start without it and add it when the questions called for it.
- **The numbers were assumptions**: To size the design, the team assumed 100,000 text exchanges and 10,000 call minutes a month, half incoming and half outgoing, plus 1,000 emails a day. They are not measured volumes. They are there so anyone can change one and see what moves in the design.
- **What depends on others**: Some steps don’t depend on code. WhatsApp asks you to verify the number and approve each message template before writing first. International calls start blocked and are opened country by country. Those procedures have to start early, because no developer can speed them up.
- **What the first version proves**: The first version has to prove one single thing: that a contact from any channel ends in the same case. That is why it doesn’t touch the customer system or include social networks, mass campaigns or custom reports. All of that can be added later without breaking what came before.

## Tools
Amazon Connect · Amazon Lex · Amazon Bedrock · Amazon Kendra · Amazon OpenSearch · Amazon SES · Salesforce · DynamoDB

## See also
- [[data-architecture-for-biopharma|Data Architecture for Biopharma]]
- [[data-lake-assessment-for-energy|Data Lake Assessment for Energy]]
- [[ml-platform-for-virus-images|ML Platform for Virus Images]]
- [[point-of-sale-that-works-offline|Point of Sale that Works Offline]]
- [[orderly-platform-shutdown|Orderly Platform Shutdown]]
- [[stock-referee|Stock Referee]]
