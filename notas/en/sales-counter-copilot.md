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

## What I learned
Before building what they ask for, find out what they need it for.

## Tools
Strands Agents · Amazon Bedrock AgentCore · Amazon API Gateway · DynamoDB · dbt · Amazon Athena · Amazon EventBridge · Amazon Data Firehose · Apache Iceberg · Amazon QuickSight

## See also
- [[finops-dashboards-on-aws|FinOps Dashboards on AWS]]
- [[e-commerce-data-lake|E-commerce Data Lake]]
- [[pharmacy-data-platform|Pharmacy Data Platform]]
- [[sales-data-warehouse|Sales Data Warehouse]]
- [[ask-your-dashboard|Ask Your Dashboard]]
