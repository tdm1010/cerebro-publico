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

## What I learned
If most of the questions are repeated, start with rules. The AI is for the rest.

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
