---
id: ai-search-review-for-education
tipo: proyecto
titulo: AI Search Review for Education
resumen: Similar isn’t the same as relevant
claves: education, educacion, educativa, students, alumnos, slow, lento, busqueda, search, relevance, relevante, opensearch, pgvector, seals, focas, edtech
origen: pagina
---

# AI Search Review for Education

## What it is
An AI tutor brought up similar but wrong texts: you asked about seals and it answered with turtles. It also felt slow. I led the review that found why and what to change. Dates: 2025.

## The challenge
Students got answers about something else, and the company doubted whether its database could handle more users.

## What I did
- I led the review.
- We measured each step of the answer separately.
- We compared three types of database for the search: relational with vectors, a search engine and a graph.
- We proposed joining two searches, by meaning and by exact word, and filtering by course before searching.

## Architecture, step by step
1. **The question**
   - A student asks: About the course they are taking. Next: Only their course.
2. **Filter first**
   - Only their course (AWS Lambda): Searching in fewer documents is faster and avoids mixing topics. Next: By meaning, By exact word.
3. **Two searches**
   - By meaning (pgvector): It finds what is similar. But similar isn’t the same as relevant. Next: Joins both lists.
   - By exact word (Text index): We proposed adding it: if you ask about seals, the document has to say seals. Next: Joins both lists.
4. **Put in order**
   - Joins both lists (RRF): What appears high in both goes first. Next: Writes with what it found.
5. **Answer**
   - Writes with what it found (Amazon Bedrock): This is where most of the time went, not in the database.

## Why it is built this way
Everyone thought the database was slow. By measuring each step we saw it was the startup, the model and opening a connection for each question.

## What was decided and why
- **Two searches instead of one**: By meaning and by exact word, and then a single list.
- **Filter before searching**: By course, so that a similar text from another topic can’t appear.

## What went wrong and how it was solved
- **The slow part wasn’t where they thought**: Opening a new connection for each question took more time than the search.

## Result
The database wasn’t the slow part: it answered in less than 80 milliseconds. The delay was in the startup, the model and opening a connection for each question. It was a review: we didn’t make the change.

## What I learned
Measure each step before blaming the database.

## Tools
Amazon Bedrock · Aurora PostgreSQL · pgvector · AWS Lambda

## See also
- [[more-ai-bible-assistant|Moré AI Bible Assistant]]
- [[whatsapp-health-agent|WhatsApp Health Agent]]
- [[rag-for-complex-documents|RAG for Complex Documents]]
- [[children-s-health-assistant|Children’s Health Assistant]]
- [[air-waybills-to-customs|Air Waybills to Customs]]
- [[tender-reader|Tender Reader]]
