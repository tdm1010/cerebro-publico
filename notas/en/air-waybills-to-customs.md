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
In an air cargo company, a team typed the data of each waybill by hand, racing against the clock. I designed a system that reads the PDFs, checks them and prepares the file for customs. It is a design: it wasn’t built. Dates: 2026.

## The challenge
Each airline uses a different format, and a mistake means corrections or fines.

## What I did
- I defined the scope, the architecture, the plan and the costs.
- I joined two readers: one that reads the text and an AI that understands what each field is.
- I designed it with no new screen: it arrives by email and leaves in Excel, as they already work.
- I added a short initial stage, to decide with real documents whether it was worth continuing.

## Architecture, step by step
It is a design: it was not built.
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
It reached a proposal. When reviewing the fields we saw that not all of them come in the document, and that is why the initial stage exists.

## What I learned
Ask for a sample of the documents before drawing anything.

## Tools
Amazon Textract · Amazon Bedrock · AWS Step Functions · DynamoDB · AWS CDK

## See also
- [[more-ai-bible-assistant|Moré AI Bible Assistant]]
- [[whatsapp-health-agent|WhatsApp Health Agent]]
- [[rag-for-complex-documents|RAG for Complex Documents]]
- [[children-s-health-assistant|Children’s Health Assistant]]
- [[ai-search-review-for-education|AI Search Review for Education]]
- [[tender-reader|Tender Reader]]
