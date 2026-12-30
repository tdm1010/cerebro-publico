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

## Project facts
- **Market**: Business software
- **Company**: A software company with no AI agents yet
- **Type of work**: In production
- **My role**: Lead architect and main developer
- **Size**: One main agent and several specialists
- **Who it helps**: Teams that review many documents and numbers by hand

## The challenge
A software company wanted AI to help professionals with detailed work on documents and numbers. It had no AI agents yet.

## What I did
- I designed the platform from scratch, as lead architect and main developer.
- I split the work: a main agent talks with the user, and each specialist does one kind of task.
- I took the math out of the model and wrote it in code.
- I added tests that stop a change if it breaks something that already worked.

## Architecture, step by step
1. **Who asks**
   - A person asks for the work: They explain it in their own words, in a conversation. Next: The main agent hands out tasks.
2. **Coordination**
   - The main agent hands out tasks (Amazon Bedrock): It understands what is needed, splits it into tasks and gives each one to the right specialist. Next: No work is lost.
3. **Queues**
   - No work is lost: Each task waits in a queue until it is finished. If something fails, it stays there and is tried again. Next: AI interprets, Code does the math.
4. **Specialists**
   - AI interprets (Amazon Bedrock): It reads, classifies and writes. It never does the math. Next: A person approves, Code does the math.
   - Code does the math (Python): The same input always gives the same result, and it can be explained. Next: A person approves.
5. **The decision**
   - A person approves: Nothing moves forward without someone reviewing it.

## Across the whole system
- More agents when there is more work (Kubernetes)
- Tests that stop a change if it breaks something
- Everything as code (Terraform)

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

## Who does each part of the work
| Part | Who does it | Why |
|---|---|---|
| Understand the request | The main agent | One single door for the person |
| Read and classify | A specialist agent | It knows one kind of task well |
| Do the math | Code | The same input gives the same result |
| Approve | A person | Someone has to answer for it |

## If something fails, what happens
| What fails | What the platform does |
|---|---|
| A task stops halfway | It stays in the queue and is tried again |
| Too much work arrives | Kubernetes adds more agents |
| A change breaks something | The tests stop it before it goes out |
| The AI misreads something | A person sees it before approving |

## In more detail
- **Why several agents and not one**: One agent that knows everything needs very long instructions, and each new rule can break an older one. With specialists, each one has few instructions and its own tests. You can improve one without touching the rest.
- **Why the math is in code**: A model can write a very convincing number that is wrong. When the calculation is code, it can be repeated, reviewed and explained line by line. The AI decides what to calculate; it never writes the result.

## Tools
Amazon Bedrock · Kubernetes

## See also
- [[lakehouse-analyst-agent|Lakehouse Analyst Agent]]
- [[pipeline-observability-agent|Pipeline Observability Agent]]
- [[app-testing-agent|App Testing Agent]]
- [[daily-cloud-cost-agent|Daily Cloud Cost Agent]]
- [[agent-for-soil-diagnosis|Agent for Soil Diagnosis]]
- [[lost-order-alerts|Lost Order Alerts]]
- [[proposal-factory-with-ai-agents|Proposal Factory with AI Agents]]
- [[homeowners-assembly-assistant|Homeowners’ Assembly Assistant]]
