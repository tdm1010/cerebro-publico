---
id: investor-funnel-by-stages
tipo: proyecto
titulo: Investor Funnel by Stages
resumen: Mostly a design: it spends only when the interest is serious
claves: investor, investors, inversionista, inversionistas, funnel, embudo, franchise, franquicia, franquicias, bureau, buro, bank, statement, estado, de, cuenta, vision, consent, consentimiento, viability, viabilidad, rules, reglas, explainable
origen: pagina
---

# Investor Funnel by Stages

## What it is
A franchise chain filtered by hand the people who wanted to invest. Reviewing everyone is expensive, and reviewing only a few lets the good ones go. I designed a funnel that goes from what is free to what is expensive. The web entry worked in a development environment. The rest is a design and it wasn’t built. Dates: 2026.

## The challenge
You have to know soon who is serious, without spending on everyone and without asking for sensitive data before its time.

## What I did
- I designed the architecture and made the decisions. The website was programmed mainly by another person on the team.
- I ordered the steps by cost: first rules, then AI and at the end the credit bureau.
- I made each rating come with its reasons in writing.
- I left whatever is doubtful, and the closing, to a person.

## Architecture, step by step
It is a design: it was not built.
1. **The entry**
   - Application and permission (Website + Cognito): The person creates their account, reads the privacy notice and sends their details. Next: Saves the application.
   - Saves the application (Lambda + DynamoDB): With the record of what was authorized. Next: First filter.
2. **Free or almost**
   - First filter (Rules): Simple rules, with no cost for each application. Next: Summarizes the motivation.
   - Summarizes the motivation (Amazon Bedrock): So that whoever reviews understands quickly what the person is looking for. Next: Reads the bank statement.
3. **If serious**
   - Reads the bank statement (Claude + Bedrock): It says how sure it is of each piece of data. What is doubtful goes to a person. Next: Checks the bureau.
   - Checks the bureau (Through an intermediary): It is the last expense, and only with the person’s authorization. Next: High, medium or low.
4. **The decision**
   - High, medium or low (Rules engine): With the reasons in writing, so it can be explained. Next: A person closes.
   - A person closes (QuickSight + CRM): They see the complete case and decide.

## Across the whole system
- Encrypted data and limited access (KMS + Lake Formation)

## Why it is built this way
Each step costs more than the previous one, so each step has to earn the next. And a rating without reasons is no use to whoever decides.

## What was decided and why
- **From free to expensive**: The bureau is never consulted for an application that was just sent.
- **An AI that sees the page, and not only a text reader**: Each bank delivers its statements in a different format.
- **Don’t measure an investor as a debtor**: They contribute capital, they don’t ask for credit. That is why the classic credit score was ruled out.
- **An intermediary, and not a direct contract with the bureau**: The company isn’t a financial institution.

## What could fail and how the design handles it
- **An altered document**: It was proposed to check that the balances add up and to compare them with other sources. Anything doubtful goes to a person.
- **Pending: adjust the limits**: The point at which someone is rated high, medium or low was left without calibrating. Each rating shows its reasons and a person always closes.

## Result
The account, the application, the privacy notice and the calendar worked in development. Reading documents, checking the bureau and rating stayed as a design. There are no measured results.

## What I learned
Ask the cheap questions first. The expensive ones are for those who get that far.

## Tools
Amazon Bedrock · AWS Lambda · DynamoDB · Amazon Cognito · AWS KMS · AWS Lake Formation · Amazon QuickSight

## See also
- [[encrypted-credit-scoring-api|Encrypted Credit Scoring API]]
- [[multi-account-aws-landing-zone|Multi-Account AWS Landing Zone]]
- [[data-governance-for-a-fintech|Data Governance for a Fintech]]
- [[agents-for-a-cybersecurity-company|Agents for a Cybersecurity Company]]
- [[complaints-agent-for-a-regulated-fintech|Complaints Agent for a Regulated Fintech]]
