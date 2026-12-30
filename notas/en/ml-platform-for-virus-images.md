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

## Project facts
- **Market**: Pharma, laboratory
- **Company**: A global pharmaceutical company, at EY
- **Type of work**: Base of the platform, built
- **My role**: I built the base of the platform on AWS
- **Size**: Three parts that run separately
- **Who it helps**: Any process where people review images one by one

## The challenge
A global pharmaceutical company wanted AI to help it identify viruses in lab images.

## What I did
- I built the foundation of the platform on AWS.
- I separated it into three parts: training, analysis and results.
- I made each part run on its own, so one can change without stopping the others.

## Architecture, step by step
1. **Laboratory**
   - Lab images: They are the raw material: what the AI learns from and what it analyzes. Next: The base that joins it all.
2. **Storage**
   - The base that joins it all (AWS): It receives the images and connects the three parts. Next: Train the AI, Analyze images.
3. **Three separate parts**
   - Train the AI (Databricks): It learns from images whose answer is already known. Next: Analyze images.
   - Analyze images (AWS): Each new image goes through the model. Next: Show results.
   - Show results (AWS): They show what the model found. Next: Helps identify a virus.
4. **Who uses it**
   - Helps identify a virus: The model helps. The specialist decides.

## Why it is built this way
Each part runs on its own, so one can change without stopping the others.

## Components
- **Training**: The AI learns from lab images, on Databricks.
- **Analysis**: Each new image goes through the model.
- **Results**: Show what the model found.
- **AWS**: Receives the images and joins the three parts.

## Result
The company has a modular base: it can improve the model without touching the rest.

## Three parts, and what each one allows
| Part | What it does | What you can change |
|---|---|---|
| Training | The AI learns from known images | The model |
| Analysis | Each new image goes through the model | How many are processed |
| Results | Show what the model found | How people see it |

## What the AI does and what the specialist does
| Step | Who |
|---|---|
| Go through every image | The AI |
| Point out what looks like a virus | The AI |
| Confirm it | The specialist |

## Tools
AWS · Databricks

## See also
- [[data-architecture-for-biopharma|Data Architecture for Biopharma]]
- [[data-lake-assessment-for-energy|Data Lake Assessment for Energy]]
- [[point-of-sale-that-works-offline|Point of Sale that Works Offline]]
- [[orderly-platform-shutdown|Orderly Platform Shutdown]]
- [[stock-referee|Stock Referee]]
- [[every-channel-one-case|Every Channel, One Case]]
