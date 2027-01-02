---
id: rag-for-complex-documents
tipo: proyecto
titulo: RAG for Complex Documents
resumen: With images, tables and difficult formats
origen: pagina
---

# RAG for Complex Documents

## What it is
A company wanted to ask questions to its own documents: PDF, Word, slides, Excel and all of its Confluence. I built in Databricks the pipeline that reads each format its own way, cleans it, puts it in order and turns it into vectors, so an AI model can find the right passage and answer with it. I did it at EY.

## Project facts
- **Market**: Pharma, internal documents
- **Company**: A global pharmaceutical company, at EY
- **Type of work**: Pipeline built and shown with a demo, 2024–2025
- **My role**: Developer, in charge of the code and the data architecture
- **Size**: PDF, Word, slides, Excel and all of Confluence
- **Who it helps**: Companies with answers buried in slides, PDFs and internal pages

## The challenge
The company wanted to use AI with its own documents and to have full control of how they were prepared. In 2024 that was hard: the tables in a Word or a PDF, the images and the slides lost their order or their meaning when they were turned into vectors. It was a new development, with no earlier version.

## What I did
- I was a developer, in charge of the code and the data architecture.
- I built the pipeline in modules, so each type of document uses the ones it needs.
- I wrote the reading, the cleaning and the vectors to measure, with Python and PySpark.
- I prepared all of the company’s Confluence, with metadata to search faster.
- I tested the precision with questions whose answer was already known.

## Architecture, step by step
1. **The company’s documents**
   - PDF: Text, images and tables, sometimes on the same page. Next: Reads each format.
   - Word: Its tables were one of the hardest things to turn into vectors. Next: Reads each format.
   - Slides: Each text box is separate, so the order has to be rebuilt. Next: Reads each format.
   - Excel: A number only makes sense with its row and its column. Next: Reads each format.
   - Confluence: All of the company’s internal documentation. Each page comes as HTML. Next: Reads each format.
2. **Databricks Jobs**
   - Runs the modules (Databricks Jobs): It starts the modules and takes care of their order. Next: Reads each format.
   - Joins the pieces (LangChain): It is the library that connects everything in the code: the readers, the splitting, the vectors, the search and the model that answers. Each type of document uses the modules it needs. Next: Reads each format.
   - Reads each format (Python · PySpark): It opens each document with the reader for its format and sends each part to its module. Next: Text from images, Keeps the tables, Cleans the HTML.
   - Text from images (OCR): It takes the text out of the images, so what they say can also be found. Next: Puts it in order.
   - Keeps the tables (Python · PySpark): Each value stays with its row and its column. If not, a table turns into loose words. Next: Puts it in order.
   - Cleans the HTML (Python · PySpark): It filters the menus and labels of each Confluence page and leaves only the content. Next: Puts it in order.
   - Puts it in order (Python · PySpark): It joins the parts in the order in which a person would read them. With disordered sentences, the model doesn’t understand the document. Next: Splits and labels.
   - Splits and labels (With metadata): It splits the text into passages and adds metadata to each one, to search faster. Next: Makes the vectors.
   - Makes the vectors (Mistral · Llama): A model turns each passage into a list of numbers that represents its meaning. Next: Clean passages.
3. **Unity Catalog**
   - Clean passages (With metadata): Each passage is kept with its metadata and its vector. The catalog controls who can read what. Next: Finds the passage.
4. **Vector Search**
   - Finds the passage (By meaning): It compares the question with all the passages and returns the ones closest in meaning. Databricks now calls it AI Search. Next: Writes the answer.
5. **Model endpoint**
   - Writes the answer (Mistral · Llama): It receives the question and the passages that were found, and answers with them. Next: Asks and reads.
6. **Databricks Apps**
   - Asks and reads (Demo): A screen to ask questions and read the answers. It was made to show that the pipeline worked. Next: Finds the passage.
7. **Precision tests**
   - Test questions (With a known answer): Questions for which the team already knew the right information. Next: Measures the precision.
   - Measures the precision (Unit tests): It asks each question and checks if the search brings the right information. Next: Finds the passage.

## Across the whole system
- All of it runs in the same platform (Databricks)
- Code made to measure (Python · PySpark)
- It joins the readers, the search and the model (LangChain)

## Why it is built this way
Each type of document goes through its own modules before becoming vectors. If the text arrives in disorder, the search doesn’t find it and the model doesn’t understand it.

## What was decided and why
- **Our own pipeline**: The company wanted to control how each document was read and how precise the search was. With its own code, every step can be seen and changed.
- **Separate modules**: A page of Confluence and a slide don’t need the same steps. Each type of document uses the modules it needs, and a new format doesn’t touch the others.
- **Metadata next to each passage**: They narrow the search before comparing meanings, so it answers faster.

## The hardest part
To reach the precision that was needed. The vectors had to be made to measure, with Python and PySpark, until the search found the right passage for each question.

## What went wrong and how it was solved
- **The tables and images in Word and PDF**: Each one has its own module: one keeps the rows and columns of a table, and another takes the text out of the images with OCR.
- **Text out of order**: The models of that time didn’t understand loose or disordered sentences. The text is put in order before it is split.
- **Confluence came as HTML**: The model could read it, but with too much noise. It is filtered and cleaned first, so only the content remains.

## Components
- **Databricks Jobs**: Runs the modules that read, clean and split the documents.
- **Python · PySpark**: The code of each module, made to measure.
- **LangChain**: Joins the readers, the splitting, the vectors, the search and the model.
- **OCR**: Takes the text out of the images.
- **Unity Catalog**: Keeps the clean passages with their metadata.
- **Vector Search**: Finds the passages closest in meaning to the question.
- **Mistral · Llama**: The models that made the vectors and wrote the answers.
- **Databricks Apps**: The screen to ask questions, made for the demo.

## Result
The company got its own pipeline to prepare documents, with control over every step. A demo app showed that it worked: someone asked, the search found the passages and the model answered with them.

## What I learned
To put the text in order before turning it into vectors. When the sentences arrive out of order, the model doesn’t understand what the document says.

## What to take care of in each format
| Format | What goes wrong | What has to be kept |
|---|---|---|
| PDF and Word | Tables turn into loose words and images are skipped | Text, table and image, together |
| Slides | The text boxes come out in any order | The order in which a person reads them |
| Excel | A number is left alone | Its row and its column |
| Confluence | It is HTML: the content comes mixed with menus and labels | Only the content |

## Where a RAG usually fails
| Step | The failure | What to check first |
|---|---|---|
| Reading | The sentences arrived out of order | The extracted text |
| Splitting | The idea was cut in half | The size of each piece |
| Search | The right paragraph doesn’t show up | What was found, without the AI |
| Answer | The AI adds something of its own | If each fact is in the text |

## In more detail
- **My role**: developer, in charge of the code and the data architecture. I worked with a product manager, a manager and other developers, between 2024 and 2025. It was my first AI project.
- **What was built**: a common data pipeline, made of modules, that adapts to different ways of turning documents into vectors. It is the base used to build a RAG in Databricks.
- **Why make it to measure**: the company wanted full control of how its documents were prepared and of how precise the search was. With the tools of that time it was hard to turn a PDF, an Excel file or an HTML page into good vectors.
- **How it was before**: it was a new development, to make use of the AI tools that were starting to come out. It didn’t replace another system.
- **Which documents it reads**: PDF, Word, slides, Excel and all of the company’s Confluence.
- **Where it runs**: everything is in Databricks. The modules run with Databricks Jobs, the data lives in Unity Catalog and the search is a Vector Search endpoint, which Databricks now calls AI Search.
- **What LangChain was used for**: to join all the pieces in the code: the readers, the splitting of the text, the vectors, the search and the model that answers.
- **How images are handled**: an OCR takes the text out, so it can also be searched.
- **How tables are handled**: each value stays with its row and its column. The tables in Word and PDF were one of the biggest challenges.
- **How Confluence is handled**: each page is HTML. The models understood it, but it had to be filtered and cleaned first to leave only the content.
- **How slides are handled**: what matters is putting the text in order. With loose or disordered sentences, the models didn’t understand the information well.
- **What the metadata is for**: each passage is kept with data that describes it, to search faster.
- **Which models were used**: Mistral and Llama, both to make the vectors and to answer.
- **How a question works**: a model endpoint connects to the search, receives the passages that were found and answers with them.
- **How precision was tested**: in several ways. One was unit tests: questions for which the right information was already known, to check if the search brought it.
- **The hardest part**: to build, with Python and PySpark, custom vectors that reached the precision needed for the questions people asked.
- **How far it went**: the team’s work was the pipeline. To show that it worked, the team made a demo with Databricks Apps, where someone could ask and read the answer.
- **What I learned**: the biggest challenge of a RAG is making the data coherent: cleaning it, keeping the context and putting the text in order before making the vectors.

## Tools
RAG · Databricks Jobs · Unity Catalog · Vector Search · Model endpoints · Databricks Apps · LangChain · Python · PySpark · OCR · Mistral · Llama

## See also
- [[more-ai-bible-assistant|Moré AI Bible Assistant]]
- [[whatsapp-health-agent|WhatsApp Health Agent]]
- [[children-s-health-assistant|Children’s Health Assistant]]
- [[ai-search-review-for-education|AI Search Review for Education]]
- [[air-waybills-to-customs|Air Waybills to Customs]]
- [[tender-reader|Tender Reader]]
