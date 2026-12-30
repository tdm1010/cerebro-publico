---
id: daily-cloud-cost-agent
tipo: proyecto
titulo: Daily Cloud Cost Agent
resumen: The spending arrives by email every day
claves: daily, cost, agent, costos, diarios, gasto, spending, email, correo, report, reporte, openclaw, bot, aws, bill, factura
origen: pagina
---

# Daily Cloud Cost Agent

## What it is
The cloud bill arrives late and doesn’t say who spent. I built an agent that sends the spending by account, by project and by AI model every day, and answers questions in the chat. I use it daily. Dates: 2026.

## Project facts
- **Market**: Cloud spending
- **Company**: A team with several AWS accounts
- **Stage**: In daily use
- **My role**: I built it and I run it
- **Size**: One report a day, in about 15 seconds
- **Who it helps**: Small teams that want to notice a charge before the bill arrives

## The challenge
A network charge kept appearing every day and nobody knew who had created it. I needed a daily notice, without opening the console.

## What I did
- I wrote the report, the permissions and the operation, on top of an open source agent platform.
- I left the math to code: the model can only run the script.
- I made it compare each day with the previous one and with the week, and estimate the end of the month.
- I gave it read-only access.

## Architecture, step by step
1. **Every day**
   - It starts on its own (6 p.m.): It remembers the last day it sent, so it doesn’t repeat it. Next: Only runs one task.
2. **Agent**
   - Only runs one task (OpenClaw + Docker): The model can only run the script. It isn’t allowed to calculate or write figures. Next: Code does the math.
3. **The numbers**
   - Code does the math (Node.js): It compares the day with the previous one and with the week, and estimates the end of the month. Next: The official spending, Email, Chat.
   - The official spending (Cost Explorer): By account, service, project and AI model. With read-only access.
4. **The alert**
   - Email (Amazon SES): The full report, account by account.
   - Chat (Google Chat): The summary, and you can ask it questions.

## Across the whole system
- It can read, never change (IAM)
- It sends a notice if it fails

## Why it is built this way
A daily email costs less than a dashboard. In the test lab, the dashboard came to cost more than the account it was watching.

## What was decided and why
- **Report the day from two days ago**: AWS takes 24 to 48 hours to settle the spending. Yesterday’s would come out incomplete.
- **An email and not a dashboard**: The dashboard cost more than the account it watched.
- **Alert only if it really matters**: It has to rise a lot compared to the average and also be more than one dollar. Otherwise, everything is noise.

## What went wrong and how it was solved
- **The AI model was retired**: And that day there was no report. Now I know how to change it and test it in minutes.
- **New accounts didn’t appear**: With no spending, they weren’t in the bill. Now the list comes from the organization.

## Result
It works every day. The first charge it brought to light led to a cleanup of resources nobody was using.

## Numbers
- **~15 s** per run
- **1.5×** the weekly average, to call it a spike
- **7** days of comparison

## What I learned
If a task is always the same, a script is enough. The AI adds value when someone asks.

## What triggers each alert
| Alert | When it appears | What it adds |
|---|---|---|
| Spike | 1.5 times the weekly average, plus one dollar | The service that grew the most |
| New service | It charges today and didn’t all week | Its name and amount |
| AWS anomaly | AWS’s own detector finds something odd | Dates and probable cause |
| Awake again | A quiet account has an alert or spends | Its full card returns |

## What each section answers
| Section | Question it answers |
|---|---|
| Summary | How much was spent, and how will the month end? |
| By client | Who is this spending for? |
| By account | Which account changed in the last seven days? |
| By project | Which project does each charge belong to? |
| AI models | Which model charged, and who called it? |

## In more detail
- **The charge nobody recognized**: The report showed a small network charge every day, but the service name didn’t explain it. Breaking it down by type of use gave the answer: a private connection that was always on and addresses nobody used. Both were removed, along with old copies that were still charging.
- **Why two conditions for a spike**: An account that goes from two cents to ten grew five times, and it doesn’t matter. One that spends a lot can rise a dollar on any normal day. Asking for both things, one and a half times the average and at least one dollar more, removes both kinds of noise.
- **Accounts that rest**: Accounts with little activity take one line instead of a full card, so the email stays short. They wake up on their own if they have an alert or spend a dollar in a day. Deciding which accounts rest is up to a person, not the agent.
- **How the month-end estimate works**: It starts from AWS’s own forecast. What is left to spend is shared among the accounts according to their average of the last seven days. If AWS gives no forecast, it uses that average times the days left. Taxes are shown apart, because they arrive all at once.
- **Making the total add up**: When an account is closed it stops having a card, but what it spent that month is still in the total. Without an explanation, the sum of the cards wouldn’t match. A note names the closed accounts and their amount for the month, so the numbers agree.
- **What it still doesn’t do**: It doesn’t break spending down by region or by person, and it doesn’t look for forgotten resources by itself. It also depends on a computer that is always on: if that computer is turned off, there is no report and nothing sends a warning.

## Tools
OpenClaw · Docker · Node.js · AWS Cost Explorer · Amazon SES

## See also
- [[multi-agent-platform-on-aws|Multi-Agent Platform on AWS]]
- [[lakehouse-analyst-agent|Lakehouse Analyst Agent]]
- [[pipeline-observability-agent|Pipeline Observability Agent]]
- [[app-testing-agent|App Testing Agent]]
- [[agent-for-soil-diagnosis|Agent for Soil Diagnosis]]
- [[lost-order-alerts|Lost Order Alerts]]
- [[proposal-factory-with-ai-agents|Proposal Factory with AI Agents]]
- [[homeowners-assembly-assistant|Homeowners’ Assembly Assistant]]
