---
id: usdm-clinical-study-pipeline
tipo: proyecto
titulo: USDM Clinical Study Pipeline
resumen: 3 to 6 minutes per study
origen: pagina
---

# USDM Clinical Study Pipeline

## What it is
The documents of a clinical study had to be typed again before they could be shared. I built the process that reads them and turns them into standard digital data, with no new code for each study. I did it at EY.

## Project facts
- **Market**: Pharma, clinical research
- **Company**: A pharmaceutical company, at EY
- **Type of work**: Built
- **My role**: I built the whole process
- **Size**: 3 to 6 minutes for each run
- **Who it helps**: Organizations that copy the same document into several systems

## The challenge
The documents of a clinical study had to be typed again before they could be shared.

## What I did
- I built the whole process, from the document to the data.
- I used the industry’s official standard as the model.
- I made it work for new studies with no new code.
- If a piece of data is missing, the process says so instead of making it up.

## Architecture, step by step
1. **Source**
   - The study document (Clinical protocol): It describes the study for people: arms, visits, activities and who can take part. Next: Runs step by step.
2. **The process**
   - Runs step by step (Apache Airflow): It runs each step in order, on its own. Next: Takes each part to its place.
   - Takes each part to its place (Python): Conversion rules move each part of the document to its place in the standard. They are the same for every study. Next: If something is missing, it says so.
3. **Review**
   - If something is missing, it says so: An empty value stays empty and is reported. It is never made up. Next: The study, as data.
4. **Standard**
   - The study, as data (CDISC USDM): The industry standard that describes a clinical study so systems can read it on their own. Next: Ready to share.
5. **Ready**
   - Ready to share (3 to 6 minutes): Nobody has to type it again, and two studies can be compared.

## Across the whole system
- It runs in the cloud (AWS)
- A new study needs no new code

## Why it is built this way
Every document is taken to the same standard. That is why a new study needs no new code.

## Components
- **Apache Airflow**: Runs each step in order, on its own.
- **CDISC USDM**: The industry standard that describes a clinical study as data.
- **Conversion rules**: Put each part of the document in its place in the standard.
- **AWS**: The cloud where the process runs.

## Result
Each study takes 3 to 6 minutes and is ready to share.

## From a document to data that systems read
| To… | With a document | With USDM |
|---|---|---|
| Share it | Send a file and capture it again | The other system reads it |
| Compare two studies | Read both side by side | Compare the same field in both |
| Add a new study | Start over | Run the same process |
| Know what is missing | Someone has to notice | The process reports it |

## What the standard describes
| Part of the study | In plain words |
|---|---|
| Arms | The groups that get each treatment |
| Visits | When each person goes to the site |
| Activities | What is done at each visit |
| Criteria | Who can take part and who can’t |
| Objectives | What the study wants to answer |

## In more detail
- **What USDM is**: the Unified Study Definitions Model, from CDISC. It describes the design of a clinical study (arms, visits, activities, eligibility criteria and objectives) as data and not as a document, so systems can read it on their own. It came out of the Digital Data Flow initiative by CDISC and TransCelerate, and version 4.0 includes the elements of the ICH M11 protocol.
- **Why it matters**: a study's definition can be shared and reused without retyping it, and two studies can be compared.
- **Why an empty field is good news**: In clinical data, a made-up value is worse than a missing one. If the document doesn’t say something, the field stays empty and is reported to someone who can fill it in. That way you know what is known and what isn’t.

## Tools
CDISC USDM · Apache Airflow · AWS

## See also
- [[smart-meter-lakehouse|Smart Meter Lakehouse]]
- [[global-financial-lakehouse|Global Financial Lakehouse]]
- [[contact-center-data-platform|Contact Center Data Platform]]
- [[electricity-market-data-automation|Electricity Market Data Automation]]
- [[one-version-of-the-truth|One Version of the Truth]]
