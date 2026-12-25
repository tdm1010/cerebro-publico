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

## The challenge
The documents had images, tables and formats that are hard to turn into vectors. A traditional RAG, made for plain text, lost much of what they said.

## What I did
- I built the way to read each format, because a slide isn’t read like a spreadsheet.
- I split the content into passages and turned them into vectors: lists of numbers that represent their meaning.
- I joined the search with an AI model that writes the answer from what was found.

## Architecture, step by step
1. Each format is read its own way: PDF; Slides; Spreadsheets; Web pages
2. Split and turned into vectors (Databricks)
3. It finds the right passages (Vector search)
4. AI writes the answer from them (LangChain)

## Why it is built this way
A traditional RAG treats everything as plain text. Here each format is read its own way first, because images and tables also say something.

## Components
- **A reader for each format**: For PDFs, slides, spreadsheets and web pages.
- **Databricks**: Processes the documents and keeps them ready.
- **Vector search**: Finds the passages closest in meaning to the question.
- **LangChain**: Joins the search with the AI model.
- **Language model**: Writes the answer from those passages.

## Result
Answers that come from the company’s own documents, even from the ones a traditional RAG couldn’t read well.

## Tools
RAG · Databricks · LangChain

## See also
- [[more-ai-bible-assistant|Moré AI Bible Assistant]]
- [[whatsapp-health-agent|WhatsApp Health Agent]]
