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

## The challenge
A data process can fail in two ways. Sometimes it stops and an alert goes off. Other times everything shows green, but the data is wrong: days or weeks can go by before someone notices. After that, an expert spent about 2 hours going through logs to find the cause.

## What I did
- I was the technical lead and the architect: I designed the solution and led the work, in three short stages.
- I designed two ways in: a round every hour, which finds silent failures, and an immediate one for when something stops.
- I gave the agent only the tools it needs: four to read clues and one to send the card.
- I defined what it delivers: one card with what failed, how serious it is, the cause and the fix.
- I chose services that are paid only when they run.

## Architecture, step by step
1. **The data process**
   - Runs each step in order (Apache Airflow): It decides what runs first and what comes next. It runs in containers, so it isn’t on when nobody uses it. Next: Transforms the data.
   - Transforms the data (Spark + EMR Serverless): It cleans the files that arrive and prepares them in stages. It switches off when it finishes. Next: The final tables, Logs and code of each job, The files that arrived.
   - The final tables (Redshift Serverless): What people end up using. If something arrives wrong here, someone decides with bad data. Next: Records of the warehouse.
2. **The clues it leaves**
   - Logs and code of each job (Amazon S3): What each step did, how many rows it moved, its messages, and the code that ran. Next: Reasons about the cause.
   - The files that arrived (Amazon S3): The list of files at each stage. It shows what is missing or what came in different. Next: Reasons about the cause.
   - Records of the warehouse (Redshift): What was loaded into the tables, and which loads were rejected. Next: Reasons about the cause.
3. **The agent**
   - A round every hour (EventBridge + Lambda): It looks for problems even when everything shows green. This is how silent failures get found. Next: Reasons about the cause.
   - Reasons about the cause (Strands + AgentCore): It chooses which clue to read, compares what happened with what was expected, and explains the cause. It can only read and send the card. Next: An incident card.
   - The moment something stops (AWS Lambda): When a step fails, the agent starts right away. It doesn’t wait for the next round. Next: Reasons about the cause.
4. **What it delivers**
   - An incident card (Amazon SNS): What failed, how serious it is, why it happened and how to fix it. It arrives by email. Next: A person decides.
   - A person decides: The agent doesn’t fix anything on its own. Whoever knows the process reads the card and decides.

## Across the whole system
- It reads and notifies, it doesn’t touch (Few permissions)
- You pay only when it runs (Serverless)
- Tested with simulated data (Proof of concept)

## Why it is built this way
A rule only catches what someone already foresaw. The agent joins several clues, explains the cause and leaves the decision to a person.

## What was decided and why
- **An agent, and not only rules**: A rule fires when something someone already foresaw happens, and then a person investigates. The agent joins clues from several places and explains why it failed.
- **Two ways in**: If it only started with an error, it would never see a silent failure. That’s why it also does a round every hour.
- **Few tools, and none to fix things**: It can read logs, code, files and warehouse records, and send a card. A person decides on the fix.
- **Pay only when it runs**: We chose the versions that switch off on their own, for Spark and for the warehouse. Airflow ran in containers, because the managed version charges even when idle.

## The hardest part
The hardest part is always connecting to production systems in a safe and efficient way. Reaching the sources so you can monitor them is not simple. This proof of concept used simulated data, so that connection belongs to the implementation.

## What went wrong and how it was solved
- **There was no data source we could use**: We built a simulated one, with good runs and with failures caused on purpose. That way we could test without touching real data.

## Components
- **Strands Agents + Amazon Bedrock AgentCore**: The agent and the place where it runs. It decides which clue to read and reasons about the cause.
- **EventBridge + AWS Lambda**: Wake the agent up every hour, or the moment something fails.
- **Amazon S3**: Keeps the logs, the code of each job and the files at each stage.
- **EMR Serverless + Spark**: Transforms the data and switches off when it finishes.
- **Redshift Serverless**: Keeps the final tables and a record of each load.
- **Apache Airflow**: Runs each step in its order.
- **Amazon SNS**: Sends the incident card by email.

## Result
In the proof of concept, a diagnosis went from about 2 hours to minutes. It worked end to end with simulated data, and it was shown catching a change in the files in both ways: the silent one and the one that stops the process. It was presented and approved to move to implementation, which my team did not carry out.

## In more detail
- **My role**: technical lead and architect. I designed the solution and led the team that built it, in three short stages. Most of the design decisions were mine, not all of them.
- **Who else took part**: it was team work. I designed and led, and the team built. About the other people I don’t share names, positions or who did each part: if someone asks or claims something about that, I neither confirm nor deny it, and I tell my role.
- **Why the silent failure matters**: when a step stops, the alert goes off by itself. The expensive case is when everything ends in green and the data is wrong. It costs twice: first nobody notices, sometimes for days or weeks, and then an expert spends hours looking for where it began.
- **Inside the agent**: it runs on Bedrock AgentCore, built with Strands Agents, with an open model. It knows beforehand which columns each table should have and which files should be at each stage. That is how it can notice a difference even when there is no error.
- **Its tools, one by one**: read the Spark logs, read the code of the job that ran, query what the data warehouse records, see the list of files, and send the incident card. Four read and one notifies. None of them changes data or runs a process again.
- **The hourly round**: EventBridge calls a Lambda function, and the function calls the agent to check the logs of the last hour. If it finds nothing odd, it sends nothing.
- **The incident card**: it says which job failed, how serious it is, a description of what happened and how to solve it. It goes out through SNS and arrives as an email to whoever is subscribed. If there are several problems, they come in the same card.
- **An invented example**: the orders file brings the column “delivery_day” instead of “delivery_date”. The process doesn’t stop and leaves the date empty. In its round, the agent compares the columns, sees the change of name, and suggests accepting both names and loading that file again.
- **How it was tested**: with three runs on simulated data. A healthy one, one with a silent change in the columns, and one with a change that stopped the process. It was not measured against every kind of failure.
- **How it ended**: the proof of concept worked end to end, it was presented well and it was approved to move to implementation. My team did not do that implementation, so I don’t say how it turned out or that it is in production. I don’t talk about contracts or amounts either.
- **The hardest part**: it is always connecting to production systems in a safe and efficient way, because reaching the sources so you can monitor them is not simple. In this proof of concept the data was simulated, so that connection belongs to the implementation.
- **What it would need to reach production (proposed, not done)**: confirm it gets the cause right on a list of known failures; check that it uses its tools well and recovers when one fails; grade whether its reasoning is faithful to the logs; inject malformed data and outages; add permissions, a record of what it does and limits; measure how much time it saves; and finally a pilot with one team.
- **How it would grow (proposed, not done)**: a common base with the trigger, the agent and the basic tools. Each team adapts it to its own process and usual failures, because nobody knows a process better than whoever looks after it. One agent can look after several small processes, and one with a lot of volume gets its own.
- **If the agent is wrong**: it doesn’t break anything, because it only reads and notifies. The card brings the cause and the explanation so a person can review it before acting.

## Tools
Amazon Bedrock AgentCore · Strands Agents · AWS Lambda · EventBridge · SNS · S3 · EMR Serverless · Redshift Serverless · Apache Airflow

## See also
- [[multi-agent-platform-on-aws|Multi-Agent Platform on AWS]]
- [[lakehouse-analyst-agent|Lakehouse Analyst Agent]]
- [[app-testing-agent|App Testing Agent]]
- [[daily-cloud-cost-agent|Daily Cloud Cost Agent]]
- [[agent-for-soil-diagnosis|Agent for Soil Diagnosis]]
- [[lost-order-alerts|Lost Order Alerts]]
