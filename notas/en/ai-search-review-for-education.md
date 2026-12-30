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

## Project facts
- **Market**: Online education
- **Company**: An education company with an AI tutor
- **Stage**: Review delivered; the change wasn’t ours
- **My role**: I led the review
- **Size**: About 5,000 text fragments reviewed and 3 types of database compared
- **Who it helps**: Any AI search that brings back something similar but wrong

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

## Numbers
- **< 80 ms** took the search in the database
- **300–500 ms** added by opening a connection
- **~5,000** text fragments in the search

## What I learned
Measure each step before blaming the database.

## Where the time went, by our review
| Step | Time it adds | What it needs |
|---|---|---|
| Waking up the function | 1 to 2 seconds, on the first call | Fewer cold starts |
| Opening a new connection | 300 to 500 ms per question | Reusing open connections |
| Searching by meaning | Less than 80 ms | Nothing for now |
| Reading and filtering files | 200 to 500 ms | Filtering before searching |
| Writing the answer | Several seconds | Sending the model only what helps |

## Three databases, three strengths
| Type | What it does best | What to watch |
|---|---|---|
| Relational with vectors | Joins text, meaning and filters in one query | Connections, and growth on a single server |
| Search engine | Spreads the load across several machines | One more service to pay for and run |
| Graph | Follows explicit links between topics | Someone has to build the links first |

## In more detail
- **When the right answer is “not here”**: A search by meaning always brings something back, even if the topic doesn’t exist. A search for the exact word can come back empty, and that empty result is worth a lot. If nobody mentions seals, the tutor can say it has nothing instead of talking about turtles.
- **The patch that was already there**: The tutor already asked another model to reorder the results and discard the bad ones. It helped, but it added a wait and a cost to every question. The proposal was to bring better text from the start, so there would be less to clean up afterwards.
- **How the material was cut**: Each document was cut into pieces of about 500 tokens, with 100 repeated between one piece and the next so ideas aren’t split in half. Each piece became a list of 1,024 numbers that represent its meaning. Those lists are what gets compared with the question.
- **Would it hold more students?**: We calculated 1,000 people asking at once and a million fragments. On paper the same database holds up if it is given more capacity. It is a calculation, not a load test, and the report should be read that way before promising anything.
- **Why not go straight to a graph**: A graph follows real links: this topic belongs to this course. It attacks the confusion at the root. But first someone has to extract those links from all the material, and maintain them. The simpler step was trying two searches on the database they already had.
- **A database that falls asleep**: A serverless database can lower its capacity or pause when nobody uses it. It saves money, but the first student of the day pays with a wait. The review explained which setting controls it, so the company could choose between saving and answering quickly.

## Tools
Amazon Bedrock · Aurora PostgreSQL · pgvector · AWS Lambda

## See also
- [[more-ai-bible-assistant|Moré AI Bible Assistant]]
- [[whatsapp-health-agent|WhatsApp Health Agent]]
- [[rag-for-complex-documents|RAG for Complex Documents]]
- [[children-s-health-assistant|Children’s Health Assistant]]
- [[air-waybills-to-customs|Air Waybills to Customs]]
- [[tender-reader|Tender Reader]]
