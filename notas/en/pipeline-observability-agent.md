---
id: pipeline-observability-agent
tipo: proyecto
titulo: Pipeline Observability Agent
resumen: From about 2 hours to minutes
origen: pagina
---

# Pipeline Observability Agent

## What it is
When a data process failed, finding out why took about 2 hours. I led a proof of concept of an AI agent that explains the cause and recommends the fix in minutes. I did it at EY.

## The challenge
When a data process failed, someone had to read through its logs to find out why. It took about 2 hours.

## What I did
- I led the proof of concept.
- We gave the agent the logs each process leaves when it runs.
- We asked it for two things: the cause, explained, and the recommended fix.

## Architecture, step by step
1. A data process fails
2. The agent looks for the cause (Amazon Bedrock)
3. What it delivers: The cause, explained; The recommended fix

## Why it is built this way
The agent explains and recommends, but a person decides.

## Components
- **Process logs**: What each run did, and where it stopped.
- **Amazon Bedrock**: The AI model that reads the logs and reasons about the cause.
- **Diagnosis**: The cause and the recommended fix, in plain words.
- **A person**: Reads the recommendation and decides.

## Result
In the proof of concept, a diagnosis went from about 2 hours to minutes.

## Tools
Amazon Bedrock

## See also
- [[multi-agent-platform-on-aws|Multi-Agent Platform on AWS]]
- [[lakehouse-analyst-agent|Lakehouse Analyst Agent]]
