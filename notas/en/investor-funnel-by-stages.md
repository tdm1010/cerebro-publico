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

## Project facts
- **Market**: Franchises
- **Company**: A franchise chain that looks for people to invest
- **Stage**: The web entry worked in development; the rest is design
- **My role**: I designed the architecture and made the decisions
- **Size**: A 4-step web entry, tested with 60 checks, and a design with 3 possible ratings
- **Who it helps**: Any business that filters applications and pays for each check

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

## Numbers
- **60 / 60** checks passed by the web entry, in development
- **4** steps in the web entry
- **10 s** minimum with the privacy notice open

## What I learned
Ask the cheap questions first. The expensive ones are for those who get that far.

## What each step costs, and when it runs
| Step | Cost | It only runs if… |
|---|---|---|
| Form and simple rules | Almost nothing | Always |
| Summary of the motivation, with AI | Cents | The form shows real intent |
| Reading the bank statement | Cents per document | They declare enough capital and upload it |
| Credit bureau | A fee per query | Everything before went well and they authorize it |
| Closing | A person’s time | The case is already complete |

## What weighs in the rating
| Signal | Weight | What it answers |
|---|---|---|
| Fraud or serious default on record | Discards | Is there a risk that can’t be accepted? |
| Available capital | High | Can they invest without being left with nothing? |
| Payment behavior | Medium | Do they keep their commitments? |
| Motivation | Medium | Do they understand what they are getting into? |
| How much debt they can take on | Doesn’t count | They invest; they don’t borrow |

## In more detail
- **An application, step by step (invented example)**: Laura fills in the form and says how much she can invest. The rules see that it is enough and the AI summarizes why she wants to. She uploads her bank statement and it adds up. Only then is she asked to authorize the bureau. A person receives the case rated high, with its reasons.
- **How an altered statement gives itself away**: The opening balance plus what came in, minus what went out, must give the closing balance. And one month has to begin where the last one ended. The design also looks at which program made the file and when it was changed. None of this proves fraud: it sends the case to a person.
- **Why not go directly to the bureau**: A direct contract is meant for those who lend money, and it obliges them to report their whole portfolio every month. This company doesn’t lend. An intermediary already has that contract, collects the person’s authorization and leaves a folio for each query.
- **What is kept and what is deleted**: The bank statement is deleted after the needed data is taken from it. The authorization and the query folio are kept for at least a year, because they prove that there was permission. That is how it was designed; it was never used with real statements.
- **What did work**: The team built the four-step entry, with a video, a privacy notice, an account and a calendar. The notice can only be accepted after 10 seconds open and after reaching the end. The complete run passed 60 of 60 checks in development.
- **A single door**: The original idea was a second WhatsApp number with an AI that would talk to each person. I moved the entry to the website: a form with rules already filters, documents are uploaded in the same place and there is no second channel to maintain. WhatsApp stayed as an option for reminders.

## Tools
Amazon Bedrock · AWS Lambda · DynamoDB · Amazon Cognito · AWS KMS · AWS Lake Formation · Amazon QuickSight

## See also
- [[encrypted-credit-scoring-api|Encrypted Credit Scoring API]]
- [[multi-account-aws-landing-zone|Multi-Account AWS Landing Zone]]
- [[data-governance-for-a-fintech|Data Governance for a Fintech]]
- [[agents-for-a-cybersecurity-company|Agents for a Cybersecurity Company]]
- [[complaints-agent-for-a-regulated-fintech|Complaints Agent for a Regulated Fintech]]
