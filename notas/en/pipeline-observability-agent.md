---
id: pipeline-observability-agent
tipo: proyecto
titulo: Pipeline Observability Agent
resumen: From about 2 hours to minutes
origen: pagina
---

# Pipeline Observability Agent

## What it is
Some failures stop a data process, and others leave everything green with wrong data. I designed and led the proof of concept of an AI agent that finds both, explains the cause and recommends the fix in minutes. I did it at EY.

## Project facts
- **Market**: Pharma, data operations
- **Company**: A biopharmaceutical company, at EY
- **Stage**: Proof of concept, approved to be implemented
- **My role**: Technical lead and architect
- **Size**: 3 runs tested, with simulated data
- **Who it helps**: Teams that look after data processes every day

## The challenge
A data process can fail in two ways. Sometimes it stops and an alert goes off. Other times everything shows green, but the data is wrong: days or weeks can go by before someone notices. After that, an expert spent about 2 hours going through logs to find the cause.

## What I did
- I was the technical lead and the architect: I designed the solution and led the work, in three short stages.
- I designed two ways in: a round every hour, which finds silent failures, and an immediate one for when something stops.
- I gave the agent only the tools it needs: four to read clues and one to send the card.
- I defined what it delivers: one card with what failed, how serious it is, the cause and the fix.
- I chose services that are paid only when they run.

## Architecture, step by step
1. **The test source**
   - Creates test data (AWS Lambda): There was no source we could use, so we built one. This function answers with invented data, good or with a failure on purpose. Next: Hands them over.
   - Hands them over (API Gateway): The door to that source. The process asks for the data here, the way it would with a real system, and gets it as JSON. Next: Directs each step.
2. **The conductor**
   - Directs each step (Apache Airflow, in Docker): It asks for the data, saves each table separately and starts each step in its order. It also wakes the agent up. Next: Data as it arrives, Wakes the agent up.
3. **The data process**
   - Data as it arrives (Amazon S3): The first stop. Each table is saved exactly as it came, so you can always go back to the original. Next: Fixes the types, Reasons about the cause.
   - Fixes the types (EMR Serverless): A Spark job turns text into dates and numbers, and does the basic cleaning. It switches off when it finishes. Next: Clean data, Logs and code.
   - Clean data (Amazon S3): The second stop: the same data, now with the right types. Next: Builds the tables.
   - Builds the tables (EMR Serverless): Another Spark job updates the final tables with what is new. Next: Finished tables, Logs and code.
   - Finished tables (Amazon S3): The tables ready to load, kept as files. Next: Tables to query.
   - Tables to query (Redshift Serverless): It loads the tables with COPY, and people query them here. It also records each load, and the agent reads that. Next: Reasons about the cause.
   - Logs and code (Amazon S3): The two Spark jobs leave here what they did, their messages and the code that ran. It is the agent’s main clue. Next: Reasons about the cause.
4. **Agent**
   - Wakes the agent up (AWS Lambda): It calls the agent with a short order: check the logs and report only if it’s needed. It runs every hour, and also when a step fails. Next: Reasons about the cause.
   - Reasons about the cause (Bedrock AgentCore + Strands): It knows which columns and files should be there. It chooses which clue to read, compares and explains the cause. It has five tools: four read and one notifies. Next: Sends the card.
   - Sends the card (Amazon SNS): The incident card reaches the team by email: what failed, how serious it is, why and how to fix it. Next: A person decides.
   - A person decides: The agent doesn’t fix anything on its own. Whoever knows the process reads the card and decides.

## Across the whole system
- It reads and notifies, it doesn’t touch (Few permissions)
- You pay only when it runs (Serverless)
- Tested with simulated data (Proof of concept)

## Why it is built this way
A rule only catches what someone already foresaw. The agent joins several clues, explains the cause and leaves the decision to a person.

## What was decided and why
- **Two ways in**: If it only started with an error, it would never see a silent failure. That’s why it also does a round every hour.
- **Few tools, and none to fix things**: It can read logs, code, files and warehouse records, and send a card. A person decides on the fix.
- **EMR Serverless, and not an EMR cluster**: A cluster that is always on charges even when nothing runs, and someone has to manage it. This one starts with the job and switches off when it ends.
- **Redshift Serverless, and not a fixed one**: The same reason: you pay for the queries and there is no cluster to look after.
- **Airflow in Docker, and not the managed one**: Amazon’s managed version (MWAA) charges all the time. For a proof of concept, a container was enough.

## The hardest part
The hardest part is always connecting to production systems in a safe and efficient way. Reaching the sources so you can monitor them is not simple. This proof of concept used simulated data, so that connection belongs to the implementation.

## What went wrong and how it was solved
- **There was no data source we could use**: We built a simulated one: a Lambda function behind API Gateway, which answers like a real system. It gives good data or data with a failure on purpose. That way we could test without touching real data.

## Components
- **Strands Agents + Amazon Bedrock AgentCore**: The agent and the place where it runs. It decides which clue to read and reasons about the cause.
- **AWS Lambda**: One creates the test data. Another wakes the agent up every hour, or when something fails.
- **Amazon API Gateway**: The door to the test source, as if it were a real system.
- **Amazon S3**: Keeps the logs, the code of each job and the files at each stage.
- **EMR Serverless + Spark**: Transforms the data and switches off when it finishes.
- **Redshift Serverless**: Keeps the final tables and a record of each load.
- **Apache Airflow**: Runs each step in its order and calls the agent. It ran in Docker.
- **Amazon SNS**: Sends the incident card by email.

## Result
In the proof of concept, a diagnosis went from about 2 hours to minutes. It worked end to end with simulated data, and it was shown catching a change in the files in both ways: the silent one and the one that stops the process. It was presented and approved to move to implementation. My part ended there: others were left in charge of implementing it.

## Five tools, and none that changes data
| Tool | What it is for |
|---|---|
| Read the Spark logs | See what each job did |
| Read the job’s code | Understand what it was supposed to do |
| Check the warehouse records | Know what was loaded |
| See the list of files | Notice if one is missing |
| Send the card | Tell a person |

## In more detail
- **My role**: technical lead and architect. I designed the solution and led the team that built it, in three short stages. The design decisions were mine.
- **Who else took part**: it was team work. I designed and led, and the team built. About the other people I don’t share names, positions or who did each part: if someone asks or claims something about that, I neither confirm nor deny it, and I tell my role.
- **Why the silent failure matters**: when a step stops, the alert goes off by itself. The expensive case is when everything ends in green and the data is wrong. It costs twice: first nobody notices, sometimes for days or weeks, and then an expert spends hours looking for where it began.
- **Inside the agent**: it runs on Bedrock AgentCore, built with Strands Agents, with an open model. It knows beforehand which columns each table should have and which files should be at each stage. That is how it can notice a difference even when there is no error.
- **Its tools, one by one**: read the Spark logs, read the code of the job that ran, query what the data warehouse records, see the list of files, and send the incident card. Four read and one notifies. None of them changes data or runs a process again.
- **The AWS architecture, end to end**: a Lambda function behind API Gateway plays the source and answers with invented data in JSON. Airflow asks for it, saves each table separately in S3 and starts the steps. A Spark job in EMR Serverless fixes the types and leaves clean data in a second S3 zone. Another Spark job builds the final tables, also in S3, and Redshift Serverless loads them with COPY. Both jobs leave their logs and their code in an S3 bucket. Airflow calls a Lambda function, the function wakes up the agent in Bedrock AgentCore, and the agent notifies through SNS.
- **The hourly round**: Airflow calls a Lambda function, and the function calls the agent with a short order: check the logs and report only if it’s needed. It looks at the last hour. If it finds nothing odd, it sends nothing.
- **The immediate response**: when a step of the process fails, the agent starts right then and doesn’t wait for the round.
- **The steps of the process**: ask for the data and save it, fix the types, build the tables, create the table in the warehouse, load it and update the catalog. In the loud failure, the step that builds the tables stops and the next ones don’t run. In the silent one, all of them finish well.
- **Where the time goes in a silent failure**: first in noticing it, days or weeks, because no step reports an error and a person who uses the data finds out. Then in finding the cause: an expert goes through logs and tables by hand. And finally the bad period has to be loaded again.
- **An agent against fixed rules**: a rule detects and warns, but only what someone already programmed, and a new failure needs new code. Many alerts wear people out and they stop reading them. The agent relates logs, code, files and loads, and says why it failed in plain words.
- **What was chosen and against what**: EMR Serverless instead of an EMR cluster; Redshift Serverless instead of a fixed Redshift; Airflow in Docker instead of MWAA, the managed version. The reason is the same in all three: not paying for something that is on without being used, and not having to manage it. And our own source, because there was none to connect to.
- **The incident card**: it says which job failed, how serious it is, a description of what happened and how to solve it. It goes out through SNS and arrives as an email to whoever is subscribed. If there are several problems, they come in the same card.
- **An invented example**: the orders file brings the column “delivery_day” instead of “delivery_date”. The process doesn’t stop and leaves the date empty. In its round, the agent compares the columns, sees the change of name, and suggests accepting both names and loading that file again.
- **How it was tested**: with three runs on simulated data. A healthy one, one with a silent change in the columns, and one with a change that stopped the process. It was not measured against every kind of failure.
- **How it ended**: the proof of concept worked end to end, it was presented well and it was approved to move to implementation. My part and my team’s part ended there. Others took over the implementation. The answer to “is it in production?” is: my part was the proof of concept, it was approved for implementation and others took it from there.
- **The hardest part**: it is always connecting to production systems in a safe and efficient way, because reaching the sources so you can monitor them is not simple. In this proof of concept the data was simulated, so that connection belongs to the implementation.
- **What it would need to reach production (proposed, not done)**: confirm it gets the cause right on a list of known failures; check that it uses its tools well and recovers when one fails; grade whether its reasoning is faithful to the logs; inject malformed data and outages; add permissions, a record of what it does and limits; measure how much time it saves; and finally a pilot with one team.
- **How it would grow (proposed, not done)**: a central team builds the common base once: the trigger, the agent, its memory, its identity and the basic tools. Each team adapts it to its own process and usual failures, because nobody knows a process better than whoever looks after it. One agent can look after several small processes, and one with a lot of volume gets its own.
- **Does it have memory?**: memory between one round and the next is part of what was proposed to grow it, not of the proof of concept. In the test, each round starts from the logs of the last hour.
- **What it costs**: I don’t give amounts. What kept spending low was the design: the serverless versions of EMR and Redshift, and Airflow in a container, so nothing is paid for while idle.
- **What would come next or what I’d do differently**: test it with many more known failures before trusting it, and start early on secure access to the real sources, which is the hardest part.
- **If the agent is wrong**: it doesn’t break anything, because it only reads and notifies. The card brings the cause and the explanation so a person can review it before acting.

## Tools
Amazon Bedrock AgentCore · Strands Agents · AWS Lambda · API Gateway · SNS · S3 · EMR Serverless · Redshift Serverless · Apache Airflow

## See also
- [[multi-agent-platform-on-aws|Multi-Agent Platform on AWS]]
- [[lakehouse-analyst-agent|Lakehouse Analyst Agent]]
- [[app-testing-agent|App Testing Agent]]
- [[daily-cloud-cost-agent|Daily Cloud Cost Agent]]
- [[agent-for-soil-diagnosis|Agent for Soil Diagnosis]]
- [[lost-order-alerts|Lost Order Alerts]]
- [[proposal-factory-with-ai-agents|Proposal Factory with AI Agents]]
- [[homeowners-assembly-assistant|Homeowners’ Assembly Assistant]]
