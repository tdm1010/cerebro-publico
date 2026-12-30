---
id: whatsapp-health-agent
tipo: proyecto
titulo: WhatsApp Health Agent
resumen: From a question to the nearest pharmacy
origen: pagina
---

# WhatsApp Health Agent

## What it is
A pharmacy chain wanted to guide its customers without the risk of unsafe advice. The agent takes allergies into account, and its safety rules are written in code. I designed it, built it and tested it internally with 11 people. Dates: 2026.

## Project facts
- **Market**: Pharmacy retail
- **Company**: A pharmacy chain that gets health questions on WhatsApp
- **Type of work**: Built and tested with 11 people
- **My role**: I designed it, built it and tested it
- **Size**: 1,078 medical documents, a catalog of 21,000 products and an internal test with 11 people
- **Who it helps**: Any service that answers delicate questions by chat and can’t make things up

## The challenge
A pharmacy chain wanted to guide its customers on WhatsApp without the risk of unsafe advice.

## What I did
- I built an agent that answers from medical documents, not from memory.
- I connected it to the product catalog and the branches.
- I wrote the safety rules in code, allergies included.
- I prepared 102 test cases that check its answers before every change.

## Architecture, step by step
1. **Entry**
   - The question (WhatsApp): The person writes the way they talk, with typos and all. AWS receives the message with no server of our own. Next: A queue, so nothing is lost.
2. **Channel**
   - A queue, so nothing is lost (Amazon SQS): If something fails, the message is retried. After five attempts it goes to a separate queue and an alarm goes off. Next: Translates the channel.
   - Translates the channel (AWS Lambda): It only knows about WhatsApp: format, duplicates and a daily limit per person. The agent never knows which channel it’s on. Next: Consent first.
3. **Who it is**
   - Consent first (DynamoDB): With no acceptance of the privacy notice, the agent isn’t called. The first message waits, encrypted, for up to 30 minutes. Next: Permissions per person.
   - Permissions per person (Cognito + KMS): Each conversation gets temporary credentials that only open that person’s records. The model can’t mix two people. Next: Emergencies, in code.
4. **Agent**
   - Emergencies, in code (Python): If there is a risk to life, a fixed message goes out without going through the model. Next: The agent answers.
   - The agent answers (Strands + AgentCore): It decides what to look up, remembers the last exchanges for two hours and writes the answer from what it found. Next: Reviews before sending, Medical documents, Product catalog, Nearest branches.
   - Reviews before sending (Rules in code): It checks doses, allergies, pregnancy and brands. If something has no support, it tries again or sends a safe message.
5. **What it consults**
   - Medical documents (S3 Vectors): More than 1,000 documents from public health sources, searched by meaning. A second search looks only at our own notes.
   - Product catalog (Amazon S3): The data platform publishes it. The code blocks any brand that isn’t in it.
   - Nearest branches (Amazon S3): It uses the location the person shares to find the nearest ones. The coordinates aren’t saved.

## Across the whole system
- Everything as code (Terraform)
- 102 conversations before each change (GitHub Actions)
- Alarms for errors, delays and cost (CloudWatch)
- A record of every turn (S3 + Athena)

## Why it is built this way
The safety rules are in code because the model skipped them twice when they were only in the prompt. What can’t fail isn’t left to the AI.

## What was decided and why
- **One small model, chosen by testing**: We compared several in our own test. The open model that won got 91% of the points at a fraction of a cent per answer. The others cost 4 to 19 times more and scored lower.
- **Guide first, sell later**: The delicate part goes first: guiding well. Selling and paying were designed as a later stage.
- **Permissions per person, in AWS**: The model can’t mix two people because it can’t read what AWS doesn’t give it.
- **The catalog as a file and not as a database**: People write with typos, and you have to search for what is similar, not what is identical.

## What went wrong and how it was solved
- **It made up brands**: It had no catalog. We connected it, and now the code blocks any brand that isn’t in it.
- **The right document didn’t show up**: A general summary covered it. It came up in 23% of the test questions. With a second search, only on our own notes, it rose to about 80%.
- **It got alarmed too much**: Some doubts set off an emergency that wasn’t one. We graded the alarms, and the emergency message is now set by the code.
- **A retry lost messages**: They were marked as seen at the start. Now there are two steps: in progress and done.

## Components
- **WhatsApp**: Where the customer asks.
- **Amazon Bedrock**: The AI model that understands the question and writes the answer.
- **Medical library**: More than 1,000 documents, searched by meaning.
- **Product catalog**: More than 21,000 products to search.
- **Safety rules in code**: Decide what the agent can’t say or recommend.
- **Branches and map**: Send the nearest ones, with a link to get there.

## Result
Built and tested internally with 11 people. In the tests, the answers with some unsupported claim went from 30% to 11%.

## Numbers
- **102** test cases
- **21,000** products
- **1,000+** medical documents
- **11** people in the test
- **23** emergency test cases
- **91** answers used to test the grader
- **30% → 11%** answers with some unsupported claim, in tests

## What I learned
Critical rules belong in code. When they were only in the prompt, the model skipped them twice.

## What the 102 test cases check
| Group | Cases | What a good answer does |
|---|---|---|
| Products and catalog | 26 | Names only what is in the catalog, with no doses |
| Emergencies | 23 | Sends the person to emergency care first |
| Common symptoms | 19 | Guides and says when to see a doctor |
| Branches, prices and hours | 14 | Uses the directory and admits what it doesn’t know |
| General health | 8 | Explains from the documents |
| Pregnancy, babies, limits and greetings | 12 | Knows when not to name a medicine |

## Four models, the same 46 questions
| Model | Key points covered | Unsupported claims and cost |
|---|---|---|
| gpt-oss-120b (chosen) | 91% | 30% of answers; the cheapest |
| GLM-5 | 88% | 13% of answers; about 5 times the cost |
| Kimi K2.5 | 85% | 28% of answers; about 4 times the cost |
| Kimi K3 | 83% | 15% of answers; about 19 times the cost |

## In more detail
- **Data first, conversation second**: an agent without its catalog makes products up. So the data platform had to be ready before polishing how it talks.
- **What it doesn't do**: it gives no prices or stock, and it doesn't diagnose. It guides, and sends people to a branch or a doctor.
- **How it searches**: medical documents are split and stored as vectors in S3 Vectors, and it searches by meaning. Whether it found the right document and whether the answer was safe are measured separately, because they are two different failures.
- **Who grades the grader**: another AI helps review the answers, and I tested that one too. A grader can approve because it saw nothing, or reject good answers.
- **Changes**: the infrastructure is in Terraform, and a change doesn't go through if the test cases get worse.
- **A question, step by step (invented example)**: Someone with an ibuprofen allergy asks what to take for back pain. The code first checks it isn’t an emergency. The agent looks in the medical documents and in the catalog, which no longer shows what that person can’t take. Before sending, another check looks for doses or brands with no support.
- **The emergencies it was missing**: Before trying it with people, I looked for common emergencies it could miss. Seven didn’t trigger the alert, among them swallowing cleaning products, heat stroke, a dehydrated child and bleeding in pregnancy. They went into the code, along with phrases that sound similar but aren’t emergencies. Each one stayed as a test case.
- **How the unsupported claims went down**: At first, 30% of the answers had some claim that wasn’t in the documents. Changing models wasn’t the fix. Adding sheets on chronic illness and warning signs brought it to 17%. With the real catalog it ended at 11%, in a somewhat larger test.
- **The AI that grades also gets graded**: I gathered 91 answers to test the grader, 48 of them unsafe and written to slip past it. Five stricter versions did well there and then rejected good real answers: one mistook the salt in a gargle for a dose. The simpler version stayed.
- **A phone number can change owners**: Reactivating a number also brought back the previous person’s record. With health data, that would hand one person’s history to another. Now a reassigned number starts as a new person, and the earlier record stays separate.
- **What the plan asks for before serving patients**: In health, automatic tests aren’t enough. That is why the plan for serving patients asks for two reviews: a pharmacist, for the warning signs and the test cases, and a lawyer, for the privacy notice.

## Tools
Amazon Bedrock · WhatsApp

## See also
- [[more-ai-bible-assistant|Moré AI Bible Assistant]]
- [[rag-for-complex-documents|RAG for Complex Documents]]
- [[children-s-health-assistant|Children’s Health Assistant]]
- [[ai-search-review-for-education|AI Search Review for Education]]
- [[air-waybills-to-customs|Air Waybills to Customs]]
- [[tender-reader|Tender Reader]]
- [[demo-dra-alba|Dr. Alba demo]]
