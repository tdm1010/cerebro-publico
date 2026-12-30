---
id: proposal-factory-with-ai-agents
tipo: proyecto
titulo: Proposal Factory with AI Agents
resumen: Some agents write and others check
claves: proposal, proposals, propuesta, propuestas, factory, fabrica, preventa, presales, qualify, calificar, oportunidad, opportunity, word, excel, mcp, fastmcp, claude, code, subagents, subagentes, documents, documentos, internal, tool, herramienta, interna
origen: pagina
---

# Proposal Factory with AI Agents

## What it is
A technical proposal took many hours from the most expensive people, and its quality depended on who wrote it. I built a team of agents that decides whether an opportunity is worth it, writes the proposal and checks it before it is delivered. It is an internal tool that keeps evolving. Dates: 2026.

## The challenge
The mistakes were found late. For example, a total that said one thing in the Word file and another in the Excel.

## What I did
- I built it from start to finish.
- I gave each agent a single job: qualify, gather what is known, write or review.
- I put two reviews before the delivery: programs for what is exact and an agent for what has to make sense.
- I built the connection that uploads the files to Google Drive.
- I compared two models before choosing one.

## Architecture, step by step
1. **The opportunity**
   - Notes and documents: What is known about the company and what it needs. Next: Decides who is next.
   - Decides who is next (Claude Code): It receives the opportunity and calls the right agent for each stage. Next: Is it worth it?.
2. **Understand**
   - Is it worth it? (Qualifying agent): It evaluates the opportunity and delivers a report, before anyone spends hours on it. Next: Gathers what is known.
   - Gathers what is known (Diagnosis): It turns loose notes and files into a single base to write from. Next: Writes the proposal.
3. **Write**
   - Writes the proposal (Proposal agent): It follows the templates and works on that single base. Next: The Word and the Excel.
   - The Word and the Excel (openpyxl + python-docx): They come out as Office files, ready to open and edit. Next: Checks what is exact.
4. **Doubt**
   - Checks what is exact (Python): Structure, sums and that both files say the same. Next: Checks that it makes sense.
   - Checks that it makes sense (Reviewing agent): It reads the proposal as a demanding reviewer would. Next: Uploads the files.
5. **Deliver**
   - Uploads the files (FastMCP + Google Drive): A connection of its own takes them to the shared folder. Next: The team receives it.
   - The team receives it (Lucid): With the diagrams ready for whoever is going to build it.

## Across the whole system
- Model chosen after comparing two
- Sections found by name

## Why it is built this way
A program catches what is exact, like a sum. An agent catches what doesn’t make sense. Neither one is enough on its own.

## What was decided and why
- **Office files, and not Google documents**: They give more control over the format, and a proposal has to look right.
- **Two different reviews**: A program checks sums and structure without getting tired. An agent reads for what doesn’t sound right.
- **Find each section by its name, and not by its position**: Templates change. If the program looks for “row 12”, it breaks at the first change.
- **Choose the model by comparing**: I tried two before deciding.

## What went wrong and how it was solved
- **The parts stopped matching each other**: The templates, the prompts and the reviewers had changed separately. An audit put them back in line.
- **Figures that didn’t match between two files**: They used to be found late. Now a program compares the Word and the Excel before uploading them.

## Result
It is used internally and keeps evolving. I haven’t measured how many hours it saves, so I don’t give a figure.

## What I learned
An agent that writes needs another one that doubts.

## Tools
Claude Code · MCP · FastMCP · Python · openpyxl · python-docx · Google Drive · Lucid

## See also
- [[multi-agent-platform-on-aws|Multi-Agent Platform on AWS]]
- [[lakehouse-analyst-agent|Lakehouse Analyst Agent]]
- [[pipeline-observability-agent|Pipeline Observability Agent]]
- [[app-testing-agent|App Testing Agent]]
- [[daily-cloud-cost-agent|Daily Cloud Cost Agent]]
- [[agent-for-soil-diagnosis|Agent for Soil Diagnosis]]
- [[lost-order-alerts|Lost Order Alerts]]
- [[homeowners-assembly-assistant|Homeowners’ Assembly Assistant]]
