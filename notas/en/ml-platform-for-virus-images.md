---
id: ml-platform-for-virus-images
tipo: proyecto
titulo: ML Platform for Virus Images
resumen: A global pharmaceutical company
origen: pagina
---

# ML Platform for Virus Images

## What it is
It helps the company identify viruses in lab images. I built its foundation on AWS in separate parts: training the AI, analyzing the images and showing the results each run on their own. I did it at EY.

## The challenge
A global pharmaceutical company wanted AI to help it identify viruses in lab images.

## What I did
- I built the foundation of the platform on AWS.
- I separated it into three parts: training, analysis and results.
- I made each part run on its own, so one can change without stopping the others.

## Architecture, step by step
1. Lab images
2. Three parts, each on its own: Train the AI (Databricks); Analyze the images (AWS); Show the results (AWS)
3. Help to identify a virus

## Why it is built this way
Each part runs on its own, so one can change without stopping the others.

## Components
- **Training**: The AI learns from lab images, on Databricks.
- **Analysis**: Each new image goes through the model.
- **Results**: Show what the model found.
- **AWS**: Receives the images and joins the three parts.

## Result
The company has a modular base: it can improve the model without touching the rest.

## Tools
AWS · Databricks

## See also
- [[data-architecture-for-biopharma|Data Architecture for Biopharma]]
- [[data-lake-assessment-for-energy|Data Lake Assessment for Energy]]
