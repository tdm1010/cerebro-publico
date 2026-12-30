---
id: more-ai-bible-assistant
tipo: proyecto
titulo: Moré AI Bible Assistant
resumen: Quotes checked against the original
origen: pagina
---

# Moré AI Bible Assistant

## What it is
I wanted AI answers I could trust when studying the Bible, so I designed and built an assistant. It searches Scripture first, and a checker compares every quote with the original before you see it. Dates: 2026.

## Project facts
- **Market**: AI and religious study
- **Company**: My own product, open by invitation
- **Type of work**: Working, by invitation
- **My role**: I designed and built it
- **Size**: One app for web, iPhone and Android
- **Who it helps**: Any assistant that has to quote its sources exactly

## The challenge
I wanted AI answers I could trust when studying the Bible: Scripture first, and quotes that are real.

## What I did
- I designed and built it, from the first sketch to the app.
- I separated the search in the Bible from the search in the library.
- I made a checker that compares each quote with the original text.
- I review the quality of each book before adding it to the library.

## Architecture, step by step
1. **Where you ask**
   - Your question (Web, iPhone and Android): One single web app, packaged for phones with Capacitor. Next: Your own space.
   - Your own space (Amazon Cognito): Each person signs in and nobody can read another person’s questions. Next: The Bible, first, A library of hundreds of books.
2. **Two separate searches**
   - The Bible, first (By verse): It searches verse by verse, which is precise, and answers with the whole passage, which gives context. Next: By meaning, By exact word.
   - A library of hundreds of books (By passage): It has its own search, so the number of books never buries Scripture. Next: By meaning, By exact word.
3. **How it searches**
   - By meaning (Vectors): It finds “do not be afraid” when you ask about anxiety, even though the words are different. Next: AI writes.
   - By exact word (Text index): It finds a proper name or a phrase exactly as written. Next: By reference.
   - By reference (SQL · Turso): If you ask for an exact verse, it comes from the database, not from similarity. Next: AI writes.
4. **The answer**
   - AI writes (Claude): It writes only with the passages that were found. Next: Checks each quote.
   - Checks each quote (In code): It compares every quote with the original, word by word. If it doesn’t match, you don’t see it as a quote.

## Across the whole system
- Each book is reviewed before it goes in (EPUB · MOBI · DOCX · OCR)
- The infrastructure is code (Terraform)
- Other assistants can use the library (MCP)

## Why it is built this way
The Bible and the library are searched separately, so the books never bury Scripture. And the quotes are checked by code, not by the AI.

## Components
- **Claude**: Writes the answer from what was found.
- **Search by meaning**: Finds passages that talk about the topic, even with other words.
- **Search by word**: Finds the exact word or name.
- **Quote checker**: Compares every quote with the original, in code.
- **Web and phone app**: One app for the browser, iPhone and Android.

## Result
It’s live by invitation, and every quote is checked before you see it.

## Numbers
- **100%** quotes checked

## What I learned
The expensive mistake isn’t the AI model, it’s splitting the text badly.

## Three searches, one for each kind of question
| Search | When it helps | Example |
|---|---|---|
| By meaning | The words are different, the topic is the same | Anxiety finds “do not be afraid” |
| By exact word | A name or a phrase | Zacchaeus |
| By reference | You already know the verse | John 3:16 |

## What the AI does and what code does
| Task | Who does it | Why |
|---|---|---|
| Understand the question | The AI | People ask in their own words |
| Bring the exact verse | Code | A quote is not guessed |
| Write the explanation | The AI | Only with the passages found |
| Check every quote | Code | It compares word by word |

## In more detail
- **Two sizes of text**: I search by verse, which is precise, and answer with the whole passage, which gives context. With that change, a verse that wasn't even in the top 50 results became the first.
- **Two searches at once**: one by meaning, with vectors, and one by exact word. The first finds "do not be afraid" when you ask about anxiety; the second, a proper name.
- **Quotes are not guessed**: when you ask for an exact verse, it comes from the database with SQL, not by similarity.
- **Quality before spending**: each book is checked before turning it into vectors, so I don't pay for badly read text. It takes EPUB, MOBI, DOCX, Markdown and scanned PDF, with OCR.
- **The app**: a single web app, packaged for iPhone and Android with Capacitor, with a Node.js server and sign-in with Amazon Cognito. The database is Turso.
- **Privacy**: nobody reads another person's questions.
- **With other tools too**: the library has an MCP server, so an AI assistant can query it.
- **The same method works elsewhere**: Replace the Bible with contracts, manuals or regulations and the problem is the same: an answer is only useful if you can check where it came from. Searching the main source first, and having code compare each quote, carries over without changes.

## See also
- [[whatsapp-health-agent|WhatsApp Health Agent]]
- [[rag-for-complex-documents|RAG for Complex Documents]]
- [[children-s-health-assistant|Children’s Health Assistant]]
- [[ai-search-review-for-education|AI Search Review for Education]]
- [[air-waybills-to-customs|Air Waybills to Customs]]
- [[tender-reader|Tender Reader]]
- [[demo-more-ai|Moré AI demo]]
