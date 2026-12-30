---
id: air-waybills-to-customs
tipo: proyecto
titulo: Air Waybills to Customs
resumen: A design: from PDF to the Excel they already use
claves: cargo, carga, aerea, air, waybill, guias, pdf, customs, aduana, ocr, textract, excel, flights, vuelos, document, extraction, extraccion
origen: pagina
---

# Air Waybills to Customs

## What it is
In an air cargo company, a team typed the data of each waybill by hand, racing against the clock. I designed the architecture of a system to read the PDFs, check them and prepare the file for customs. Dates: 2026.

## Project facts
- **Market**: Air cargo
- **Company**: An air cargo company that prepares customs files for each flight
- **Type of work**: Architecture design and proposal
- **My role**: I defined the scope, the architecture, the plan and the costs
- **Size**: Thousands of waybills a month, with 13 to 17 fields typed by hand on each one
- **Who it helps**: Any team that retypes data from PDFs with many layouts into an official form

## The challenge
Each airline uses a different format, and a mistake means corrections or fines.

## What I did
- I defined the scope, the architecture, the plan and the costs.
- I joined two readers: one that reads the text and an AI that understands what each field is.
- I designed it with no new screen: it arrives by email and leaves in Excel, as they already work.
- I added a short initial stage, to decide with real documents whether it was worth continuing.

## Architecture, step by step
It is an architecture design.
1. **It arrives by email**
   - Air waybills in PDF (Amazon SES): The team already works by email. There is no new app to learn. Next: The original is kept.
   - The original is kept (Amazon S3): Each PDF is linked to its flight. Next: Reads tables and text.
2. **Reading**
   - Reads tables and text (Amazon Textract): It is the most expensive part: about 70% of the estimated cost. Next: Understands each field.
   - Understands each field (Claude + Bedrock): It answers with a fixed format. If something can’t be read, it leaves it empty. Next: Rules and cross-checks.
3. **Review**
   - Rules and cross-checks (AWS Lambda): It compares weights and pieces between the main waybill and its parts, and flags what is doubtful. Next: The status of each one.
   - The status of each one (DynamoDB): By flight and by waybill. Next: The Excel they already use.
4. **Delivery**
   - The Excel they already use: Doubtful cells have a comment. It is also delivered if a document is missing. Next: A person submits it.
   - A person submits it: The system prepares. The person is responsible to customs.

## Across the whole system
- Order, waits and retries (Step Functions)
- Metrics and alarms (CloudWatch)

## Why it is built this way
Empty is better than guessed: at customs, a made-up figure costs more than a missing one.

## What was decided and why
- **Text reader plus AI**: The formats change: one reads and the other understands.
- **Empty rather than guessed**: At customs, a made-up figure costs more than a missing one.
- **No new screen**: The team already works with email and Excel.

## What could fail and how the design handles it
- **The volume was misunderstood**: When we clarified it, the estimated cost doubled. Now I ask for volumes in writing.

## Result
The architecture, the plan and the costs, with an initial stage to check with real documents which fields can be read. The goal: from about an hour per flight to 10 or 15 minutes.

## Numbers
- **13–17** fields per waybill
- **7** fields that were clear in the samples
- **10–15 min** per flight: the goal, against about an hour by hand
- **62** tasks in the work plan

## What I learned
Ask for a sample of the documents before drawing anything.

## Which fields can really be read
| Data | Clear in the samples? | What it needs |
|---|---|---|
| Waybill number and type | Yes | Tell the main one from its parts |
| Weight and pieces | Yes | Add up the parts and compare |
| Origin and destination | Yes | Check against airport codes |
| Description of the goods | Yes | Copy it as written |
| Consignee, agent and date | Not always | More samples from each layout |
| Tariff code and declared value | Not always | Rules or a catalog, not just reading |

## The short trial against the full project
| What changes | Short trial | Full project |
|---|---|---|
| Time | 3 weeks | 8 weeks |
| Documents | 30 to 50 real waybills, one batch | 50 or more, plus load tests |
| Fields | The 7 clear ones | All 13 to 17 |
| What gets built | 4 scripts | The whole flow, from email to Excel |
| What it leaves | A report to decide: go, adjust or stop | A system the team can use |

## In more detail
- **One flight, step by step**: The PDFs for a flight arrive by email. Each one is read on its own and matched to its main waybill. When the last one comes in, the system waits five minutes for latecomers, compares weights and pieces, and returns one Excel file. Doubtful cells carry a comment for the person who checks.
- **Why the size of the flight matters**: A typical flight took about an hour of typing. One with more than 200 waybills could take several hours. Reading documents in parallel changes that, because a big flight stops being a long line. The goal of the design: 10 to 15 minutes per flight.
- **How the reading is graded, in the design**: Ten waybills are checked by hand and used as the truth. Each field gets its own grade, because a good average can hide a bad weight. Above 85 %, the field is ready. Between 60 and 85 %, it needs another round. Below that, the scope is discussed again.
- **Finding out who made the mistake**: Every error would be sorted by its origin: the text reader missed it, the AI misunderstood it, or the format we asked for was wrong. Each cause has a different fix. Changing the prompt doesn’t help if the text never came out of the PDF.
- **How many documents it takes**: Thirty to fifty documents are enough to spot a serious problem, not to promise a percentage. That is why the design asks for the margin of error next to each grade. In the full project, some documents are for tuning and others are kept aside for the final test.
- **Why reading comes first**: The first stage focuses on reading well. Files come in by email and are deleted after 30 days. Connecting to the company’s systems and to the customs validator comes next, once the reading has proved itself. That way nobody pays for a connection too early.

## Tools
Amazon Textract · Amazon Bedrock · AWS Step Functions · DynamoDB · AWS CDK

## See also
- [[more-ai-bible-assistant|Moré AI Bible Assistant]]
- [[whatsapp-health-agent|WhatsApp Health Agent]]
- [[rag-for-complex-documents|RAG for Complex Documents]]
- [[children-s-health-assistant|Children’s Health Assistant]]
- [[ai-search-review-for-education|AI Search Review for Education]]
- [[tender-reader|Tender Reader]]
