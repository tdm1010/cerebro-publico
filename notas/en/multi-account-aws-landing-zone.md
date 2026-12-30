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

## Project facts
- **Market**: Cloud infrastructure
- **Company**: The team’s own AWS organization
- **Type of work**: In use
- **My role**: I helped build the organization; I built the base for test accounts
- **Size**: A base of 23 resources per account, tagging in 8 AWS services
- **Who it helps**: Any team that has outgrown a single cloud account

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
   - A label with who created it (EventBridge + Lambda): New resources in eight AWS services are labeled in less than a minute. That way you know whose each cost is.

## Across the whole system
- Each account, as code (Terraform)
- Protection against deletion
- Repositories share data without sharing secrets (Parameter Store)

## Why it is built this way
Separate accounts keep a mistake or a cost from spreading. And because everything is code, opening and closing one is repeatable: Tomás already did the full cycle.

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
- **Amazon EventBridge + AWS Lambda**: Notice a new resource and label it, in eight AWS services.
- **Queue and alarms**: If the label fails, the case is kept and an alert goes out.

## Result
Every change is reviewed before it is applied, and in the test accounts it is clear who created each resource. The label system costs less than a dollar a month.

## Numbers
- **23** resources in the base of an account
- **8** AWS services with automatic tags
- **< 1 min** to tag a new resource, in the recorded test

## What I learned
Protect from deletion what it would hurt to lose.

## Three ways to tag resources
| Option | How fast | What was decided |
|---|---|---|
| An event and a function | Seconds | Chosen for test accounts |
| A rule that reviews resources (AWS Config) | Minutes to hours | Ruled out: slower and more expensive |
| Both together | Seconds, plus a later review | The option for production accounts |

## Closing an account, in order
| Step | What is removed | Why at that point |
|---|---|---|
| 1. The website | 45 resources | It reads settings that the data part publishes |
| 2. The data | 16 resources, after a final copy | It depends on the account’s network |
| 3. The base | 33 resources | Nothing else uses it by then |
| 4. The account | The account itself | AWS allows reopening it for 90 days |

## In more detail
- **Why label at birth**: when a resource is created, an event reports it and a small function adds who created it. It takes seconds. The alternative, going through the account every month asking "whose is this?", is too late.
- **The scare that became a rule**: a change that looked harmless would have replaced a whole account. Since then, whatever would hurt to lose is protected from deletion.
- **Opening an account takes two rounds**: The first round only creates the account. The second one enters it and builds the network, the place where Terraform keeps its records and the link with GitHub. They can’t be a single step, because Terraform needs the account to exist before it can go in.
- **It started by hand and then became code**: The organization was first created with commands. A month later it was brought into Terraform without rebuilding it: the code was written to match what already existed. From then on, a plan with no changes is the proof that code and reality agree.
- **What happens when someone creates a resource**: AWS records the creation and an event starts a small function. It checks that the resource isn’t tagged yet, finds who created it and writes the tag. If it fails, it tries three more times and then keeps the case for 14 days so a person can review it.
- **How far the tagging reaches**: It listens to 20 kinds of events in 8 services, including servers, storage, databases and functions. Containers, Glue and message queues would come next. In the recorded test, a storage bucket created without a tag had one in under a minute.
- **A detail that could erase tags**: In S3, writing one tag replaces all the others. If the function wrote only its own, it would erase what the team had already added. That is why it reads the existing tags first, adds the new one and saves the complete list.
- **Where the charges come from**: Having many accounts costs nothing: AWS doesn’t charge for the organization, the accounts or the roles. It charges for what runs inside. That is why the base has no shared internet gateway (NAT) running all the time, and a script shows the estimated cost before anything is applied.

## Tools
AWS Organizations · Terraform · Amazon EventBridge · AWS Lambda

## See also
- [[encrypted-credit-scoring-api|Encrypted Credit Scoring API]]
- [[data-governance-for-a-fintech|Data Governance for a Fintech]]
- [[agents-for-a-cybersecurity-company|Agents for a Cybersecurity Company]]
- [[complaints-agent-for-a-regulated-fintech|Complaints Agent for a Regulated Fintech]]
- [[investor-funnel-by-stages|Investor Funnel by Stages]]
