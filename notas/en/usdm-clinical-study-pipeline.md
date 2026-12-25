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

## The challenge
The documents of a clinical study had to be typed again before they could be shared.

## What I did
- I built the whole process, from the document to the data.
- I used the industry’s official standard as the model.
- I made it work for new studies with no new code.
- If a piece of data is missing, the process says so instead of making it up.

## Architecture, step by step
1. Clinical study documents
2. A process runs by itself, step by step (Apache Airflow)
3. If something is missing, it says so
4. They become a standard (CDISC USDM)
5. Data ready to share (3 to 6 minutes)

## Why it is built this way
Every document is taken to the same standard, so a new study needs no new code.

## Components
- **Apache Airflow**: Runs each step in order, on its own.
- **CDISC USDM**: The industry standard that describes a clinical study as data.
- **Conversion rules**: Put each part of the document in its place in the standard.
- **AWS**: The cloud where the process runs.

## Result
Each study takes 3 to 6 minutes and is ready to share.

## Tools
CDISC USDM · Apache Airflow · AWS

## See also
- [[smart-meter-lakehouse|Smart Meter Lakehouse]]
- [[global-financial-lakehouse|Global Financial Lakehouse]]
