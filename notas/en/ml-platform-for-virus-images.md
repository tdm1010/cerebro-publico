---
id: ml-platform-for-virus-images
tipo: proyecto
titulo: ML Platform for Virus Images
resumen: From the microscope to the result
origen: pagina
---

# ML Platform for Virus Images

## What it is
A lab looks for viruses in microscope photos of tissue samples. I led the team that built the application on AWS that connects the lab’s software with the AI models in Databricks: it receives each photo, asks the model, applies the lab’s rules and returns the result. I did it at EY.

## Project facts
- **Market**: Pharma, laboratory
- **Company**: A global pharmaceutical company, at EY
- **Type of work**: Built and deployed, 2025
- **My role**: Technical lead and architect
- **Size**: 3 developers, about 8 months
- **Who it helps**: Labs and plants that review images one by one

## The challenge
To know if a sample had a virus, the lab had to let it incubate for at least 7 days and then a person checked it under the microscope and labeled it by hand. The company already had AI models that could read those photos, but nothing connected them with the software the lab uses every day.

## What I did
- I led a team of 3 developers for about 8 months, in 2025.
- I designed the architecture and the whole solution, in separate modules.
- I worked with the client to understand the lab’s rules and turn them into steps.
- I reviewed all the code, the deployments and the tests of how it worked.
- I also ran the work plan and the sessions, and removed what was blocking the team.

## Architecture, step by step
1. **Laboratory**
   - Lab software (Microscopes and inventory): It controls the microscopes, takes the photos and keeps the inventory of samples. It sends the photos and reads the results. Next: Lets a photo in, Photos of each plate.
2. **API Gateway**
   - Lets a photo in (AWS Lambda): It creates a temporary link to upload one photo. That way the photo goes straight to S3 and doesn’t pass through the API. Next: Photos of each plate.
   - Answers queries (AWS Lambda): A second API, made the same way. It returns the results and lets the lab download the photos. Next: Lab software.
3. **Amazon S3**
   - Photos of each plate (With the plate ID): They are microscope photos of plates with tissue samples. The models read them from here. Next: A photo arrived, Organizes the data.
4. **EventBridge**
   - A photo arrived (Event): When a photo lands in S3, it sends a notice with the ID of the plate. That controls what starts and for which photo. Next: Prepares the question.
5. **Step Functions**
   - Prepares the question (AWS Lambda): It gathers what the model needs to know besides the photo: type of microscope, zoom, virus and date. The data science team defined that list. Next: Calls the model.
   - Calls the model (AWS Lambda): It makes one call for each photo and waits for the answer. Next: Looks for the virus, Sets aside what fails.
   - Sets aside what fails (DLQ): A separate queue for what couldn’t be processed. The rest keeps going. Next: Record of each run.
   - Applies the lab’s rules (AWS Lambda): It counts the positives in each quadrant and decides if the quadrant is positive. Then it does the same with the whole plate, and labels it. Next: Results.
6. **Databricks**
   - Looks for the virus (Model endpoints): The model divides the sample into quadrants, like a matrix, zooms in on each one and looks for signs of the virus: particles, color changes. The company’s data scientists trained it. Next: Applies the lab’s rules.
   - Organizes the data (Unity Catalog): It controls which files and data each model can read. Next: Looks for the virus.
7. **Amazon RDS**
   - Record of each run (Runs and failures): What ran, what failed and when. It is used to monitor the platform.
   - Manual label (To compare): What a person decided about the same sample. It is kept next to the model’s result, to compare them.
   - Results (By quadrant and plate): The matrix of each sample as a table, with the label of each quadrant and of the whole plate. Next: Answers queries.
8. **Network and security**
   - Shared private network (VPC): It joins the accounts where the application, Databricks and the lab’s servers live.
   - Encrypts the data (AWS KMS): It keeps the keys used to encrypt the data.
9. **Deployment**
   - Installs everything (Terraform): The whole infrastructure is written as code, so it is installed the same way every time. Next: Lets a photo in.

## Across the whole system
- Everything as code (Terraform)
- It talks to Databricks over a private network (VPC)

## Why it is built this way
Receiving, processing and reading results are separate parts. The model can change without touching how the lab sends its photos.

## What was decided and why
- **Separate modules**: Receiving photos, processing them and reading results are separate parts. The model can change without touching how the lab sends its photos.
- **A temporary link to upload each photo**: It is the safe way for an outside system to upload and read files in S3 on its own. Each link works for a single photo and we control when it expires.
- **Its own database for the results**: The lab checks results many times. Reading them from a transactional database is more efficient than asking Databricks each time.
- **The manual label next to the model’s**: Keeping both makes it possible to compare them and know how often the model is right.

## The hardest part
The network. The application had to talk to the models in Databricks and to the lab’s servers, and each one lived in a different account of the company, with very strict security. The connection was made through shared private networks (VPC).

## What went wrong and how it was solved
- **The lab’s rules weren’t steps yet**: How many positives make a quadrant positive, and how many quadrants make a plate positive. We defined it with the client and each rule became a step of the process.
- **A photo can fail halfway**: What fails goes to a separate queue (DLQ) and is written down in the database, so it can be reviewed without stopping the rest.

## Components
- **API Gateway**: Two doors for the lab’s software: one to send photos and one to read results.
- **Amazon S3**: Keeps each photo with the ID of its plate.
- **EventBridge**: Notices that a photo arrived and starts the process.
- **Step Functions**: Takes care of the order of the steps and of what fails.
- **AWS Lambda**: Calls the model for each photo and applies the lab’s rules.
- **Databricks**: Where the models live. The company’s data scientists trained them.
- **Amazon RDS**: Keeps the results, the manual labels and the record of each run.
- **Terraform**: Installs all of it from code.

## Result
The lab can send its photos from the software it already uses and get back which quadrants and which plates are positive. The goal of the whole project was to go from 7 days or more to 4. That reduction comes from the models; my team built what makes it possible to use them from the lab.

## What I learned
To have the rules well defined before building anything. The lab’s rules changed a lot during the project, and each change meant redoing work.

## The path of a photo
| Step | What happens | Where |
|---|---|---|
| Arrives | The lab’s software uploads it with a temporary link | Amazon S3 |
| Starts the process | Its arrival sends a notice, with the ID of the plate | EventBridge |
| Is read | The model looks for the virus, quadrant by quadrant | Databricks |
| Is labeled | The lab’s rules decide if the quadrant and the plate are positive | AWS Lambda |
| Is checked | The lab reads the result from its own software | API Gateway |

## What travels with each photo
| Data | Why the model needs it |
|---|---|
| Type of microscope | Each one takes the photo differently |
| Zoom | To know the size of what it sees |
| Virus to look for | Each one shows up in its own way: particles, color changes |
| Date of the photo | To place the photo in time |

## By hand and with the model
|   | By hand | Goal with the model |
|---|---|---|
| Time | 7 days or more | 4 days |
| Who looks for the virus | A person, at the microscope | The model, in each quadrant |
| How it’s decided | Manual label | The same rule for every plate |

## In more detail
- **My role**: technical lead and architect, with a team of 3 developers, for about 8 months in 2025. The design of the architecture and the solution was mine, and I reviewed everything: code, deployments and how it worked. I also ran the work plan and the sessions with the client.
- **Who did what**: the company’s data scientists trained the models. My team built the application that connects them with the lab, and the infrastructure it runs on.
- **How it was before**: the sample incubated for at least 7 days, and then a person checked it under the microscope and labeled it by hand.
- **The goal**: to detect the presence of a virus in 4 days instead of 7 or more. That way the inventory of samples rotates faster and there are savings. It is the goal of the whole project, not a measurement. The time reduction comes from the models; my team built the application that makes it possible to use them from the lab.
- **How the model reads a photo**: it divides the sample into quadrants, like a matrix, zooms in on each one and looks for signs. Each virus shows up in its own way: particles, color changes and others.
- **What the model receives**: the photo and its data: type of microscope, zoom, virus ID and date of the photo. The data science team defined which ones were needed.
- **How a photo is uploaded**: the lab’s software asks an API for permission (API Gateway and Lambda). The API answers with a temporary link, a presigned URL, and the photo goes straight to S3. Each link works for a single file and expires after the time we set. It is a safe way for an outside system to upload and read files without giving it access to the storage.
- **What starts the process**: when the photo lands in S3, EventBridge sends an event with the plate ID and starts Step Functions.
- **What Step Functions does**: it takes care of the order of the Lambdas: prepare the data, call the model once per photo, receive the answer, apply the rules and save. What fails goes to a separate queue (DLQ).
- **The lab’s rules**: they say how many positives make a quadrant positive and how many quadrants make the plate positive. They were defined with the client and live in the Lambdas, not in the model.
- **What Amazon RDS keeps**: the results by quadrant and by plate, the manual labels and the record of each run with its failures.
- **Why RDS and not querying Databricks**: the lab checks results many times, and a transactional database answers more efficiently.
- **How results are read**: with a second API, made like the first one. It also allows downloading the photos.
- **The network**: the application, Databricks and the lab’s servers were in different accounts. They were joined with shared VPCs so the Lambdas could talk to the models. It was one of the biggest challenges, because of the security that companies of this size ask for.
- **The other big challenge**: understanding the business rules and turning them into the steps of Step Functions.
- **How it compares with a person**: the manual label is kept next to the model’s. That makes it possible to calculate how often each version of the model is right.
- **What I would do differently**: have the business rules well defined before starting to build. They changed a lot during the project, and that means redoing work.
- **How it is installed**: all the infrastructure is in Terraform.

## Tools
AWS · API Gateway · AWS Lambda · Step Functions · EventBridge · Amazon S3 · Amazon RDS · AWS KMS · Terraform · Databricks · Unity Catalog

## See also
- [[data-architecture-for-biopharma|Data Architecture for Biopharma]]
- [[data-lake-assessment-for-energy|Data Lake Assessment for Energy]]
- [[point-of-sale-that-works-offline|Point of Sale that Works Offline]]
- [[orderly-platform-shutdown|Orderly Platform Shutdown]]
- [[stock-referee|Stock Referee]]
- [[every-channel-one-case|Every Channel, One Case]]
