---
id: usdm-clinical-study-pipeline
tipo: proyecto
titulo: USDM Clinical Study Pipeline
resumen: Clinical studies in one standard model
origen: pagina
---

# USDM Clinical Study Pipeline

## What it is
The data of each clinical study lived in PDFs and in tables that didn’t follow any standard. I designed the new model, based on USDM, and the daily process that fills it: it reads both sources, applies the rules and delivers each study ready to share. I did it at EY.

## Project facts
- **Market**: Pharma, clinical research
- **Company**: A pharmaceutical company, at EY
- **Type of work**: Built, in production
- **My role**: I led the mapping, designed the architecture and built the process
- **Size**: More than 100 tables and 1,000 variables in the standard
- **Who it helps**: Organizations that need to share complex data with others

## The challenge
A company with many clinical studies received their data from an external service and kept it in tables of its own. Those tables had no documentation and didn’t follow any industry standard, and part of the information was only in PDFs. Sharing a study meant explaining first how to read it.

## What I did
- I led the mapping for months, with a person from the business: where each piece of data in the standard comes from and which rule applies to it.
- I designed a simulator that showed the files and tables we would get, before building the final process.
- I designed the data architecture and the new model, based on USDM.
- I built the daily process: it reads, transforms, reviews and delivers each study.
- I took it to production with Jenkins, with its permissions and libraries.

## Architecture, step by step
1. **Deployment**
   - Installs each version (Jenkins): It builds each version of the job with its input variables, its libraries and the permissions it needs on S3 and Redshift. Next: New process.
2. **External service**
   - Delivers the studies (API): A service outside the company delivered the data of each study, and its changes, with its own structure. Next: Earlier process.
3. **Apache Airflow**
   - New process (Runs every day): It starts the job in EMR and takes care of the order: choose, read, build, review and deliver. Next: Chooses the studies.
   - Earlier process (It asks the API for data): It asks the external service for the data and fills the earlier tables. The new process reads from there. Next: Earlier model.
4. **Support tables**
   - Control tables (Studies, schedule and runs): They keep the list of studies, the schedule and the record of each run. That way it doesn’t rebuild everything each time. Next: Chooses the studies.
   - Official codes (CDISC): Lookup tables that turn a country, a visit or a type of medicine into its code in the standard. Next: Builds each entity.
5. **Amazon S3**
   - The study PDFs (Documents): The documents that describe each study for people. Part of the information is only here. Next: Reads each PDF.
   - A file to share (USDM JSON): The full study in the standard format, so another system can read it.
6. **Amazon EMR**
   - Chooses the studies (Python): It checks the control tables to know which studies are due in this run. Next: Reads each PDF.
   - Reads each PDF (Python PDF libraries): It finds the section it needs and turns the tables in the document into data. Next: Builds each entity.
   - Builds each entity (One builder per entity): It joins what came from the PDF with the earlier model. Each builder knows where its data comes from, which rules apply and which official code it needs. Next: Reviews the data.
   - Reviews the data (Quality rules): It checks that the data is consistent and follows the business rules. If a value is missing, it stays empty and is reported. Next: Delivers the study.
   - Delivers the study (File and tables): It writes the same study in two places: a file in S3 to share it and the tables of the new model in Redshift to query it. Next: A file to share, New USDM model.
7. **Amazon Redshift**
   - Earlier model (Tables without the standard): The tables the earlier process fills. They had no documentation and didn’t follow the standard, but the data was there. Next: Builds each entity.
   - New USDM model (More than 100 tables): The new model, based completely on the standard. It is filled from the earlier one and from the PDFs.

## Across the whole system
- Each run leaves a record (Control tables)
- A new study needs no new code

## Why it is built this way
The standard is organized by entities, so the process is too. Each entity has its own builder: if a rule changes, you change one part and not the whole process.

## What was decided and why
- **A new model, and not a patch on the old one**: The earlier tables weren’t designed around a standard. The new model follows USDM from the start and takes from the old one only the data.
- **Simulate before building**: With a model this large, it’s hard to agree on something nobody can see. The simulator produced sample JSON files and tables in Excel, and we reviewed the rules on those.
- **One builder for each entity**: Each part of the standard has its own rules and its own versions. It can be corrected and tested without touching the others.
- **Process only what’s needed**: A master table says which studies are active. Without it, each run would rebuild or update everything.
- **Two deliveries with the same content**: The JSON file is for sharing with other systems. The tables are for querying.

## The hardest part
Understanding the model. USDM has more than 100 tables and more than 1,000 variables, and I had no background in clinical studies. It was also the first time I saw a model of instances: the same table can hold the country of a study, the address of an organization or the place of a visit. I had to stop thinking in tables and start thinking in what each row represents.

## What went wrong and how it was solved
- **The earlier tables had no documentation**: We went field by field, with a person from the business, until we knew what each one meant and where it belonged in the standard.
- **The same idea came written in many ways**: A study can run in a country, a region or the whole world, and each one has its official code. I built lookup tables that translate each value: places, visits, groups, conditions and types of medicine.
- **The rules changed along the way**: The mapping took months and each review moved something. I designed version control for the changes, so we always knew which rule was current.

## Components
- **Apache Airflow**: Starts the process every day and takes care of the order.
- **Amazon EMR**: Where the whole job runs: read, build, review and deliver.
- **CDISC USDM**: The industry standard that describes a clinical study as data.
- **Python**: Reads the PDFs, applies the rules and builds each entity.
- **Amazon S3**: Keeps the PDFs that come in and the JSON files that go out.
- **Amazon Redshift**: Has the earlier tables and the new model.
- **Jenkins**: Installs each version with its settings and permissions.

## Result
The studies now live in one standard model that updates on its own. They can be shared inside and outside the company, and whoever receives them can understand the full information.

## What I learned
I would agree on a single way to write the mapping from the first day. Ours started in Excel, moved to Markdown and ended as code with versions. The code should have come earlier.

## From a document to data that systems read
| To… | With a document | With USDM |
|---|---|---|
| Share it | Send a file and capture it again | The other system reads it |
| Compare two studies | Read both side by side | Compare the same field in both |
| Add a new study | Start over | Run the same process |
| Know what is missing | Someone has to notice | The process reports it |

## One table, several meanings
| The row describes… | What it says | What it’s used for |
|---|---|---|
| A study | Country, region or whole world | Know where it runs |
| An organization | Its address | Know who takes part |
| A visit | The place | Know where each person goes |

## How the mapping evolved
| Stage | What it was good for | What it lacked |
|---|---|---|
| Excel | Agree on the rules with the business | Following the changes |
| Markdown | Write each rule with its reason | Proving the rule worked |
| Simulator in code | See the result of each rule | Running every day on its own |
| Daily process | Apply the same rules to every study | Nothing: this is how it stayed |

## What the standard describes
| Part of the study | In plain words |
|---|---|
| Arms | The groups that get each treatment |
| Visits | When each person goes to the site |
| Activities | What is done at each visit |
| Criteria | Who can take part and who can’t |
| Objectives | What the study wants to answer |

## In more detail
- **What USDM is**: the Unified Study Definitions Model, by CDISC. It describes the design of a clinical study (groups, visits, activities, criteria to take part and objectives) as data and not as a document, so systems can read it on their own. It came out of the Digital Data Flow initiative, by CDISC and TransCelerate, and version 4.0 includes the protocol elements of ICH M11.
- **My role**: I led the mapping for months with a person from the business, who helped decide what each piece of data meant. The architecture design, the simulator, the process and its deployment were mine.
- **How it was before**: an external service delivered the study data by API, with its own structure. A process kept it in the company’s own tables, with no documentation and without following a standard. Another part of the information was only in the PDFs.
- **The mapping**: for each piece of data in the standard there were three questions: where it comes from, which rule transforms it and which official code it takes. It started in Excel, moved to Markdown and ended as code, with versions for each entity.
- **The simulator**: a program that applied the rules agreed so far and produced samples of the JSON files and of the tables, in Excel. It let the business review results and not descriptions. The shape of the final process came from it.
- **Where each thing runs**: Airflow directs and Amazon EMR executes. The whole job runs in EMR: choosing the studies, reading the PDFs, building each entity, reviewing and delivering. S3 has the PDFs and the JSON files. Redshift has the earlier model and the new USDM model.
- **The two Airflow processes**: the earlier one was already there; it asks the external service for the data and fills the earlier Redshift tables. The new one is the one I designed: it reads that earlier model and the PDFs, and builds the new model.
- **One run, step by step**: Airflow starts the job in EMR every day. The control tables say which studies are due. The process reads the earlier tables in Redshift and the PDFs in S3. Each builder puts its entity together with its rules and codes. Then quality is reviewed, and the JSON file goes to S3 and the tables of the new model to Redshift.
- **How it reads the PDFs**: with Python PDF libraries, with no special service. It looks in each document for the section it needs, takes the text and the tables, and turns those tables into structured data. From there they go to the builder that uses them.
- **A model of instances**: in a common model, each table is about one thing. Here the same table of places can hold where a study runs, the address of an organization or the place of a visit. Each row is an instance, and you have to know what it belongs to in order to read it right.
- **The official codes**: the standard doesn’t accept just any text. A country, a region, a visit, a change to the protocol or a type of medicine has its code, and the codes change version too. That’s why there are lookup tables that translate each value.
- **An invented example**: one value says “Mexico and Canada” and another says “worldwide”. The first becomes two countries, each with its code. The second is a global scope, with a different code. If both were kept as text, another system couldn’t compare them.
- **What it does if a value is missing**: it leaves it empty and reports it to whoever can fill it. In clinical data, a made-up value is worse than a missing one.
- **The control tables**: a master list says which studies are active, another keeps the schedule and others record how each run went. That way it doesn’t rebuild everything each time, and you can find out what happened on a given day.
- **Is it in production?**: yes. It runs every day.
- **How it’s installed**: Jenkins builds each version with its input variables, its libraries and the permissions it needs on S3 and Redshift.
- **Why a new model**: adapting the earlier tables would have kept their structure, which wasn’t meant for sharing. The new model takes the data from them and follows the standard in everything else.
- **Why it matters**: the definition of a study can be shared and reused without explaining first how to read it, and two studies can be compared field by field.
- **What I would do differently**: a clearer mapping from the start, with a single format and versions from day one.

## Tools
CDISC USDM · Apache Airflow · Python · AWS · Amazon EMR · Amazon S3 · Amazon Redshift · Jenkins

## See also
- [[smart-meter-lakehouse|Smart Meter Lakehouse]]
- [[global-financial-lakehouse|Global Financial Lakehouse]]
- [[contact-center-data-platform|Contact Center Data Platform]]
- [[electricity-market-data-automation|Electricity Market Data Automation]]
- [[one-version-of-the-truth|One Version of the Truth]]
