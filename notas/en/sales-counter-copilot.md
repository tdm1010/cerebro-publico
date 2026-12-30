---
id: sales-counter-copilot
tipo: proyecto
titulo: Sales Counter Copilot
resumen: A design: it helps sell and shows how people are served
claves: counter, mostrador, copilot, copiloto, cashier, cajero, sales, ventas, supervisor, supervision, service, servicio, branches, sucursales, protocol, protocolo, recommendation, recomendacion, strands, agentcore, quicksight, firehose
origen: pagina
---

# Sales Counter Copilot

## What it is
A company with branches asked for a supervisor to watch whether the protocols were followed. I designed something else: a copilot that helps the cashier sell and, with that same data, shows how people are served. It is a design: it wasn’t built. Dates: 2026.

## Project facts
- **Market**: Retail with branches
- **Company**: A company with branches that serves people at a counter
- **Stage**: Design, not built
- **My role**: I designed it and made the decisions
- **Size**: 8 milestones, ending in a pilot in 1 to 3 branches; today one supervisor covers about 5
- **Who it helps**: Any business that wants to know how it serves people without watching with cameras

## The challenge
Watching people doesn’t sell. And nobody knew what the customer was asking for or whether the sale was closed.

## What I did
- I designed the solution and made the decisions.
- I changed the focus: instead of watching the cashier, helping them.
- I left the recommendations calculated beforehand, so nobody waits at the counter.
- I linked each interaction to its ticket, to know whether there was a sale.

## Architecture, step by step
It is a design: it was not built.
1. **The counter**
   - A panel at the register (Point of sale): The cashier opens an interaction without changing screens. Next: The way in.
   - The way in (API Gateway): It takes the query to the copilot. Next: Suggests what to offer.
2. **The copilot**
   - Suggests what to offer (AgentCore + Strands): It identifies the customer if they gave permission, checks the stock and suggests. Next: Suggestions already prepared, Each interaction is recorded.
   - Suggestions already prepared (DynamoDB + dbt): They are calculated beforehand, so the answer is immediate.
3. **The record**
   - Each interaction is recorded (EventBridge + Firehose): Without the cashier filling in anything else. Next: It is joined with the ticket.
   - It is joined with the ticket (Apache Iceberg): The ticket carries the number of the interaction. That way you know whether there was a sale. Next: How people are served.
4. **The supervision**
   - How people are served (QuickSight): Ratings and alerts by branch. Next: Someone acts.
   - Someone acts: They see what customers ask for and where a sale is lost.

## Across the whole system
- The customer is identified only with their permission
- With no internet, the sale continues

## Why it is built this way
A system that watches makes people uncomfortable and doesn’t sell. One that helps gets used, and by being used it leaves the data to supervise.

## What was decided and why
- **A copilot, and not cameras**: Compliance comes out of the same data the copilot produces when it helps to sell.
- **Recommendations prepared beforehand, and not live**: The goal at the counter was to answer in 1 to 2 seconds. Querying all the history at that moment takes longer.
- **No AI installed in each store**: It was considered and ruled out. The copilot works only with a connection.

## What could fail and how the design handles it
- **The internet goes down**: The copilot switches off, but never the sale.
- **It depends on another piece**: It needs the company’s own point of sale. That is why it was left among the last parts of the program.

## Result
It stayed as a finished design. There are no results, because it wasn’t built.

## Numbers
- **1–2 s** to answer at the counter, as a target
- **2–3** suggestions per interaction, by design

## What I learned
Before building what they ask for, find out what they need it for.

## One visit, moment by moment
| Moment | What the cashier sees | What is recorded |
|---|---|---|
| The customer arrives | A “new interaction” button | Branch and time |
| They give their phone or email | What they usually buy, if they agreed | Who it is and their permission |
| They say what they want | 2 or 3 suggestions that are in stock | What they asked for and what was suggested |
| They have a question | An answer about the product or offer | The question |
| They pay, or leave | The usual sale | Whether they bought, and what |

## What they asked for and what I designed
| Question | The supervisor they asked for | The copilot I designed |
|---|---|---|
| Who does it serve first? | The central team | The cashier |
| When does it act? | After the mistake | While the customer is there |
| What if nobody offers the promotion? | It sends an alert | It shows it in time |
| What does it leave? | A list of failures | What people ask for and what sells |

## In more detail
- **A number that ties everything together**: Each interaction gets a number, and the register prints that number on the ticket. Later the two records are joined. That way you know whether the suggestion ended in a sale, without asking the cashier to fill in a report and without guessing by the time.
- **Where the suggestions come from**: From three lists prepared beforehand: what sells most in that branch, what is usually bought together and what similar customers prefer. The AI combines them with what the person is asking for. How often to refresh the lists, daily or almost live, was left to be tested.
- **When a branch keeps repeating a mistake**: One miss doesn’t trigger anything. If a branch fails at the same thing several times in a row, the central team gets an alert. How many times, and which steps count, had to be decided by the operations people and not by the system.
- **What was left out on purpose**: Video. It was requested as a vision for the future, and the design leaves room for it as one more source over the same record. But it is expensive and doesn’t help anyone sell, so it didn’t go in the first version. A talking character was also left out.
- **Little that is new, much that is reused**: The customer record, the stock query, the AI base and the dashboards came from other parts of the program. Only four things were new: the panel at the register, the suggestions, the record of each interaction and the layer that reviews it.
- **What had to be measured first**: The first task in the plan was to time a real answer at the counter. The target was 1 to 2 seconds, with a small, fast model and short instructions. It was never measured, so that figure is still a target and not a result.

## Tools
Strands Agents · Amazon Bedrock AgentCore · Amazon API Gateway · DynamoDB · dbt · Amazon Athena · Amazon EventBridge · Amazon Data Firehose · Apache Iceberg · Amazon QuickSight

## See also
- [[finops-dashboards-on-aws|FinOps Dashboards on AWS]]
- [[e-commerce-data-lake|E-commerce Data Lake]]
- [[pharmacy-data-platform|Pharmacy Data Platform]]
- [[sales-data-warehouse|Sales Data Warehouse]]
- [[ask-your-dashboard|Ask Your Dashboard]]
