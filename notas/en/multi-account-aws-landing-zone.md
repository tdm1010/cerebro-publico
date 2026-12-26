---
id: multi-account-aws-landing-zone
tipo: proyecto
titulo: Multi-Account AWS Landing Zone
resumen: Separate accounts, every setting in code
origen: pagina
---

# Multi-Account AWS Landing Zone

## What it is
I helped build an AWS organization with separate accounts, where every setting is code and access expires. In the test accounts, new resources get a label with who created them. Dates: 2026.

## The challenge
When each cloud account is set up by hand, each one ends up different. And a resource nobody labeled can cost money for months without anyone knowing whose it is.

## What I did
- I helped build an AWS organization with separate accounts, where every setting is code.
- We removed the root user’s credentials: new accounts are created without its password or keys.
- Each person enters an account with a temporary role, and only if they are on the list.
- I built the base for test accounts, where new resources of the main services get a label with who created them, within seconds.
- I protected the accounts from deletion, because a change that looked harmless could have replaced a whole one.

## Architecture, step by step
1. Every setting, written in code (Terraform)
2. One organization, separate accounts (AWS Organizations)
3. How each account is born: Root user with no credentials; Access that expires; Protected from deletion
4. In test accounts, each new resource gets its label (EventBridge + Lambda)
5. If something fails, an alert goes out

## Why it is built this way
The label is added when the resource is created. Looking for its owner months later is slower and more expensive.

## Components
- **AWS Organizations**: Groups the accounts and keeps them separate from each other.
- **Terraform**: Writes every setting as code that can be reviewed.
- **Temporary roles**: Give access only to the people on the list, and it expires.
- **Amazon EventBridge + AWS Lambda**: Notice each new resource and label it.
- **Queue and alarms**: If the label fails, the case is kept and an alert goes out.

## Result
Every change is reviewed before it is applied, and in the test accounts it is clear who created each resource. The label system costs less than a dollar a month.

## What I learned
Protect from deletion what it would hurt to lose.

## In more detail
- **Why label at birth**: when a resource is created, an event reports it and a small function adds who created it. It takes seconds. The alternative, going through the account every month asking "whose is this?", is too late.
- **Orphan resources**: the base of the test accounts also looks for those nobody uses anymore and still cost money.
- **The scare that became a rule**: a change that looked harmless would have replaced a whole account. Since then, whatever would hurt to lose is protected from deletion.

## Tools
AWS Organizations · Terraform · Amazon EventBridge · AWS Lambda

## See also
- [[encrypted-credit-scoring-api|Encrypted Credit Scoring API]]
- [[data-governance-for-a-fintech|Data Governance for a Fintech]]
