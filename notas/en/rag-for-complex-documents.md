---
id: rag-for-complex-documents
tipo: proyecto
titulo: RAG for Complex Documents
resumen: With images, tables and difficult formats
origen: pagina
---

# RAG for Complex Documents

## What it is
The documents had images, tables and formats that a traditional RAG couldn’t handle well. I built AI solutions that read each format its own way, find the right passages and write the answer from them. I did it at EY.

## Project facts
- **Market**: Internal knowledge
- **Company**: At EY
- **Type of work**: Built
- **My role**: I built the AI process
- **Size**: 4 document formats
- **Who it helps**: Companies with answers buried in slides, PDFs and spreadsheets

## The challenge
The documents had images, tables and formats that are hard to turn into vectors. A traditional RAG, made for plain text, lost much of what they said.

## What I did
- I built the way to read each format, because a slide isn’t read like a spreadsheet.
- I split the content into passages and turned them into vectors: lists of numbers that represent their meaning.
- I joined the search with an AI model that writes the answer from what was found.

## Architecture, step by step
1. **The documents**
   - PDF: Text, images and tables, sometimes on the same page. Next: Each format, its own way.
   - Slides: A slide isn’t read like running text: position matters too. Next: Each format, its own way.
   - Spreadsheets: A number only makes sense with its row and its column. Next: Each format, its own way.
   - Web pages: The content is separated from the menus and the rest. Next: Each format, its own way.
2. **Preparation**
   - Each format, its own way (One reader per format): Before splitting anything, each format is read with its own rules. Next: Splits it and makes vectors.
   - Splits it and makes vectors (Databricks): Each passage becomes a list of numbers that represents its meaning. Next: The right passages.
3. **Search**
   - The right passages (Vector search): It finds the ones closest in meaning to the question. Next: Writes with what was found.
4. **Answer**
   - Writes with what was found (LangChain): It joins the search with the AI model, which answers with those passages.

## Why it is built this way
A traditional RAG treats everything as running text. Here each format is read its own way first, because images and tables also say something.

## Components
- **A reader for each format**: For PDFs, slides, spreadsheets and web pages.
- **Databricks**: Processes the documents and keeps them ready.
- **Vector search**: Finds the passages closest in meaning to the question.
- **LangChain**: Joins the search with the AI model.
- **Language model**: Writes the answer from those passages.

## Result
Answers that come from the company’s own documents, even from the ones a traditional RAG couldn’t read well.

## What gets lost in each format
| Format | What a traditional RAG loses | What you have to keep |
|---|---|---|
| PDF | Images and tables on the page | Text, image and table, together |
| Slides | Where each thing is | The order and the position |
| Spreadsheet | What a number belongs to | Its row and its column |
| Web page | Content mixed with menus | Only the content |

## Where a RAG usually fails
| Step | The failure | What to check first |
|---|---|---|
| Reading | The table arrived as loose words | The extracted text |
| Splitting | The idea was cut in half | The size of each piece |
| Search | The right paragraph doesn’t show up | What was found, without the AI |
| Answer | The AI adds something of its own | If each fact is in the text |

## Tools
RAG · Databricks · LangChain

## See also
- [[more-ai-bible-assistant|Moré AI Bible Assistant]]
- [[whatsapp-health-agent|WhatsApp Health Agent]]
- [[children-s-health-assistant|Children’s Health Assistant]]
- [[ai-search-review-for-education|AI Search Review for Education]]
- [[air-waybills-to-customs|Air Waybills to Customs]]
- [[tender-reader|Tender Reader]]
