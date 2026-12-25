---
id: multi-agent-platform-on-aws
tipo: proyecto
titulo: Multi-Agent Platform on AWS
resumen: Specialists working as one team
origen: pagina
---

# Multi-Agent Platform on AWS

## What it is
A software company had no AI agents yet. I designed the platform from scratch: one main agent talks with the user and hands each task to a specialist. AI interprets, code does the math and a person approves. It runs in production. Dates: 2026.

## The challenge
A software company wanted AI to help professionals with detailed work on documents and numbers. It had no AI agents yet.

## What I did
- I designed the platform from scratch, as lead architect and main developer.
- I split the work: a main agent talks with the user, and each specialist does one kind of task.
- I took the math out of the model and wrote it in code.
- I added tests that stop a change if it breaks something that already worked.

## Architecture, step by step
1. A person asks for the work
2. The main agent talks and hands out tasks (Amazon Bedrock)
3. Queues, so no work is lost
4. Specialists: AI interprets; Code does the math (Kubernetes)
5. A person approves

## Why it is built this way
AI is good at reading and bad at math. That is why it interprets, code calculates and a person has the last word.

## Components
- **Amazon Bedrock**: The AI models that read, interpret and write.
- **Main agent**: Understands the request and hands out the tasks.
- **Specialist agents**: Each one does a single kind of work.
- **Work queues**: Keep every task until it is finished.
- **Calculation in code**: Does the math, always the same way.
- **Kubernetes**: Runs the agents, and adds more when there is more work.

## Result
It runs in production. If something fails, the task waits in line and isn’t lost.

## What I learned
Protect what already works before adding something new.

## Tools
Amazon Bedrock · Kubernetes

## See also
- [[lakehouse-analyst-agent|Lakehouse Analyst Agent]]
- [[pipeline-observability-agent|Pipeline Observability Agent]]
