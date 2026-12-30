---
id: homeowners-assembly-assistant
tipo: proyecto
titulo: Homeowners’ Assembly Assistant
resumen: A proposal: everyone asks at the same time
claves: assembly, asamblea, asambleas, neighbors, vecinos, homeowners, condominio, edificio, building, real, estate, inmobiliario, whatsapp, twilio, peak, pico, queue, cola, support, soporte, minutes, actas
origen: pagina
---

# Homeowners’ Assembly Assistant

## What it is
On the day of a homeowners’ assembly everyone asks for access at once, and support can’t keep up. The team proposed a WhatsApp assistant that answers the simple questions with rules and leaves only the difficult ones to the AI. It was a proposal: it wasn’t built. Dates: 2025.

## Project facts
- **Market**: Residential property management
- **Company**: A platform for homeowners’ virtual assemblies
- **Stage**: Proposal, not built
- **My role**: The team proposed it
- **Size**: Three requests answered, with several assemblies at once
- **Who it helps**: Any support team with one very busy day

## The challenge
All the work arrives in a few hours, and most of the questions are the same ones.

## What I did
- The team proposed a queue that receives all the messages and hands them out at a pace the system can handle.
- We separated the simple questions from the ambiguous ones before using AI.
- We added a review before sending: that the answer is complete and doesn’t reveal private data.
- We planned a version for the help desk, which closes the request or passes it to a person.

## Architecture, step by step
It is a design: it was not built.
1. **The neighbor**
   - Writes on WhatsApp (WhatsApp + Twilio): From the same app they already use. There is nothing to install. Next: The message comes in.
   - The message comes in (API Gateway + Lambda): It receives each message and leaves it in the queue. Next: A queue for the peak.
2. **Order**
   - A queue for the peak (Amazon SQS): It keeps the messages when everyone writes at once. Next: Simple or difficult?.
   - Simple or difficult? (AWS Lambda): A classifier with rules decides the path, with no AI. Next: Simple ones, directly, Ambiguous ones, with AI.
3. **Answer**
   - Simple ones, directly (DocumentDB): It is looked up in the database and answered. Next: A last review.
   - Ambiguous ones, with AI (Bedrock Agents): The agent comes in only when the rules aren’t enough. Next: A last review.
4. **Last check**
   - A last review (A separate step): It checks the privacy and that the answer is complete. Next: The answer arrives.
   - The answer arrives (WhatsApp): In the same conversation where the neighbor asked.

## Across the whole system
- The status of each conversation (DynamoDB)
- Minutes and evidence (Amazon S3)

## Why it is built this way
The hard part isn’t answering, it is answering everyone in the same hour. The queue takes care of the peak, and the rules leave the AI only what it is needed for.

## What was decided and why
- **A queue at the entrance**: On the day of the assembly everything arrives together. The queue keeps each message until it can be answered.
- **Rules first and AI after**: A repeated question doesn’t need a model. The AI only comes in when the question is ambiguous.
- **Review before sending, and not after**: Once a message goes out on WhatsApp, it has already been read.

## What could fail and how the design handles it
- **Everyone writes at once**: The queue absorbs the peak, so no message is lost even if the answer takes a little longer.
- **An answer that shows private data**: A separate step checks the privacy and that nothing is missing before it goes out.

## Result
It stayed as a proposal. There are no measured results.

## Numbers
- **5** functions in the design
- **10×** more simultaneous requests in the planned load test

## What I learned
If most of the questions are repeated, start with rules. The AI is for the rest.

## What neighbors would be able to ask
| Request | What it would check | What it would send |
|---|---|---|
| How do I get in? | Who is asking and for which assembly | The link and the access code |
| Which homes do I represent? | The representation records | The list of homes |
| What vote was recorded for me? | The voting history | The recorded vote |

## One idea, two versions
| Topic | For the assembly | For the help desk |
|---|---|---|
| How a request arrives | WhatsApp | Help desk or WhatsApp |
| Where the answer comes from | The assembly’s records | PDF documents |
| How it ends | The reply is sent | Closed with evidence, or passed to someone |

## In more detail
- **A message, step by step**: A neighbor writes “I can’t get in”. The first function takes the home, the name and the assembly from the message and puts it in the queue. Another one decides what kind of request it is, a third looks for the code and writes the reply, and the last one reviews it before sending.
- **Why five small functions**: Receiving, coordinating, classifying, writing and reviewing were separate pieces. On the day of the assembly they don’t all work the same: receiving has to be immediate, while writing can take a little longer. Being separate, each one grows on its own, and a failure is easier to find.
- **Knowing where each message is**: Each message would have one of three states: in process, completed or error. With that, the team could see during the assembly how many people were still waiting, instead of finding out from complaints. The minutes and the evidence would be stored separately, in case someone asked later.
- **How it was going to be tested**: The plan included three tests before opening it to neighbors: the full path with sample data, failures caused on purpose, such as slow replies and lost connections, and a load of ten times more simultaneous requests. The last one mattered most, because the problem was the peak.
- **The version for a help desk**: The same idea was planned for support requests. The assistant would look for the answer in PDF documents and ask whether the problem was solved. If it was, it would close the request with evidence. If not, it would assign it to a person with everything already said.
- **What was left for later**: The first version was only for WhatsApp. In the help desk version, other channels, several languages, documents that weren’t PDF and training a model of its own were left out. The idea was to solve the most repeated questions first and see what people really asked.

## Tools
Twilio · Amazon API Gateway · Amazon SQS · AWS Lambda · Amazon Bedrock · DocumentDB · DynamoDB · Amazon S3

## See also
- [[multi-agent-platform-on-aws|Multi-Agent Platform on AWS]]
- [[lakehouse-analyst-agent|Lakehouse Analyst Agent]]
- [[pipeline-observability-agent|Pipeline Observability Agent]]
- [[app-testing-agent|App Testing Agent]]
- [[daily-cloud-cost-agent|Daily Cloud Cost Agent]]
- [[agent-for-soil-diagnosis|Agent for Soil Diagnosis]]
- [[lost-order-alerts|Lost Order Alerts]]
- [[proposal-factory-with-ai-agents|Proposal Factory with AI Agents]]
