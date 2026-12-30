---
id: proposal-factory-with-ai-agents
tipo: proyecto
titulo: Proposal Factory with AI Agents
resumen: Some agents write and others check
claves: proposal, proposals, propuesta, propuestas, preventa, presales, qualify, calificar, oportunidad, opportunity, word, excel, mcp, fastmcp, claude, code, subagents, subagentes, documents, documentos, internal, tool, herramienta, interna
origen: pagina
---

# Proposal Factory with AI Agents

## What it is
A technical proposal took many hours from the most expensive people, and its quality depended on who wrote it. I built a team of agents that decides whether an opportunity is worth it, writes the proposal and checks it before it is delivered. It is an internal tool that keeps evolving. Dates: 2026.

## Project facts
- **Market**: Technology services
- **Company**: A technical team that writes proposals for its customers
- **Stage**: In internal use and still changing
- **My role**: I built it from start to finish
- **Size**: Four agents and two checking programs; the first full test produced a plan with 39 tasks
- **Who it helps**: Any team that writes long documents where every part has to agree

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
   - Checks what is exact (Python): Structure, sums and names, in each file. Next: Checks that it makes sense.
   - Checks that it makes sense (Reviewing agent): It compares both files and reads the proposal as a demanding reviewer would. Next: Uploads the files.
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
- **Figures that didn’t match between two files**: They used to be found late. Now a program checks each file and an agent compares one with the other before uploading them.

## Result
It is used internally and keeps evolving. I haven’t measured how many hours it saves, so I don’t give a figure.

## Numbers
- **4** agents, each with one job
- **39** tasks in the first plan it produced
- **9** sections in each proposal
- **9** warnings that turn on by themselves

## What I learned
An agent that writes needs another one that doubts.

## Each agent and its limit
| Agent | What it delivers | What it can’t do |
|---|---|---|
| Qualifies | Two scores, a traffic light and the open questions | Turn down an opportunity: a person decides |
| Gathers | One questionnaire of 30 to 40 questions | Ask what was already answered |
| Writes | The plan in Excel and the proposal in Word | Create files before someone approves |
| Reviews | A list of problems with the exact text | Fix anything: it only reports |

## What the program checks, what the agent checks
| Example of a problem | Who finds it | How |
|---|---|---|
| A milestone without a deliverable | The program | The cell is empty |
| Two tasks with the same name | The program | Compares every name |
| A step that depends on a later one | The program | Follows the order of the milestones |
| A scope that ends in “etc.” | The agent | Looks for open promises |
| A service in the plan, missing from the costs | The agent | Reads the sections against each other |

## In more detail
- **One opportunity, step by step**: Someone fills in a form of 29 questions. The first agent adds public information, scores it and lists what is missing. A person decides to go on. Another agent writes the plan and then the proposal, section by section. The program checks, the reviewing agent doubts, and a person approves.
- **A score has to show its evidence**: The agent can’t just say the opportunity looks good. Each score names the fact behind it. There are also nine warnings that turn on by themselves, such as no budget, no one to decide or a date that isn’t realistic. The result informs. It doesn’t block anyone.
- **From sixty questions to thirty-odd**: When a project needs three questionnaires, that can be around 60 questions, many of them repeated. An agent merges them, removes what is already known and marks which ones are for a conversation and which ones the customer can answer alone. The target is 30 to 40.
- **Changing one line moves many**: If the customer asks to change one service, that service is also in the plan, the diagram, the costs and the scope. Before touching anything, the writing agent lists every place the change reaches. Editing only the paragraph that was mentioned is how documents start to contradict themselves.
- **What the first test proved, and what it didn’t**: The first full run gave a plan with 39 tasks and 8 milestones, and a proposal with 9 sections. Both passed every automatic check, with one false warning. That proves the form is right. It says nothing about whether the idea is good; a person still has to judge that.
- **What a person always writes**: The opening considerations, meaning what was understood about the customer and what matters to them, are never generated. The agents work from that text. If the starting point were also made by AI, it would be building on its own guesses.
- **What is still missing**: Hours before and after haven’t been measured, so there is no time-saved figure to give. The agents also lack their own test cases, to run whenever their instructions change. Today every document gets checked, but that is not the same as testing the agent that wrote it.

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
