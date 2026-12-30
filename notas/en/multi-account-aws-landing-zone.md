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
1. **Who gets in**
   - People (Role for a limited time): Each person has their name on it. The access expires on its own. Next: A central account.
   - Automatic deployment (GitHub Actions + OIDC): With no stored keys. Each role accepts only one repository and one branch. Next: A central account.
2. **Management**
   - A central account (AWS Organizations): It opens, groups and closes the others, and receives a single bill. Next: Development, Production, Testing.
3. **Separate accounts**
   - Development: Mistakes here don’t reach what people use. Next: Its own network.
   - Production: What people use. Deleting something important requires a person. Next: Its own network, Access with no open doors.
   - Testing: To try things out, with a cost alert. Next: A label with who created it.
4. **Base of each account**
   - Its own network (VPC): With ranges that don’t clash and the database with no way in from the internet.
   - Access with no open doors (Session Manager): To reach the database you open a temporary tunnel. There are no ports or SSH keys.
   - A label with who created it (EventBridge + Lambda): Each new resource is labeled in less than a minute. That way no cost is left without an owner.

## Across the whole system
- Each account, as code (Terraform)
- Protection against deletion
- Repositories share data without sharing secrets (Parameter Store)

## Why it is built this way
Separate accounts keep a mistake or a cost from spreading. And because everything is code, opening and closing one is repeatable: I already did the full cycle.

## What was decided and why
- **Temporary keys for deploying**: GitHub asks for access for each change. There is no stored key that can be stolen.
- **A tunnel instead of an open door**: We started with a database limited by address and changed it: same cost, with no exposure.
- **Label after creating, not block**: It doesn’t slow anyone down, and you know who created each thing.

## What went wrong and how it was solved
- **A change that would have replaced an account**: Changing its email in the code meant creating it again. The protection against deletion stopped it.
- **New accounts with services turned off**: Some take days to activate. We left a guide with what to check.
- **The labeling function triggered itself**: It labeled, that generated an event, and it started again. A filter by identity solved it.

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
- [[agents-for-a-cybersecurity-company|Agents for a Cybersecurity Company]]
- [[complaints-agent-for-a-regulated-fintech|Complaints Agent for a Regulated Fintech]]
- [[investor-funnel-by-stages|Investor Funnel by Stages]]
