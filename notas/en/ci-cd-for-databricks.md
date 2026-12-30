---
id: ci-cd-for-databricks
tipo: proyecto
titulo: CI/CD for Databricks
resumen: The same steps every time
origen: pagina
---

# CI/CD for Databricks

## What it is
Together with the DevSecOps team, I designed the process that installs each change to the data platform on its own, always with the same steps. I did it at DataKnow.

## Project facts
- **Market**: Credit
- **Company**: A credit information company
- **Type of work**: Built in 2023
- **My role**: I designed it with the DevSecOps team
- **Size**: Three environments, two reviewed steps
- **Who it helps**: Teams that still install changes by hand

## The challenge
When the infrastructure of a data platform is installed by hand, a forgotten step can break it.

## What I did
- I designed the pipelines together with the DevSecOps team, which looks after development, security and operations.
- We put the platform’s settings in code.
- We used Jenkins and the Databricks command line, so each change installs itself with the same steps.

## Architecture, step by step
1. **Development**
   - A change is written (Databricks): Each environment lives in its own AWS account. Next: It is saved in its branch.
   - It is saved in its branch (Bitbucket): Each branch is an environment: the history says what is in each place. Next: Another person approves.
2. **Review**
   - Another person approves (Pull request): Nobody installs anything by hand in testing or production. Next: Always the same steps.
3. **Installation**
   - Always the same steps (Jenkins): It was the official and already audited tool. It copies the code. Next: Brings the tested model, Testing.
   - Brings the tested model (MLflow): It isn’t trained again: what was tested is what is used. Next: Testing.
4. **Environments**
   - Testing (UAT): Here it is compared with a saved example. Next: Production.
   - Production (PROD): It only gets here with a second approval.

## Why it is built this way
Jenkins moves the code and MLflow moves the model. With the same steps every time, a deployment stops depending on someone’s memory.

## What was decided and why
- **One branch per environment**: The history says what is in each place.
- **The tool that was already approved**: Jenkins had already been audited. A newer one would have needed to start over.
- **Review by another person**: Before testing and before production.

## What went wrong and how it was solved
- **Databricks wasn’t connected to the repository**: The first step was done by hand, always in the same way. From there on, everything was automated.
- **It couldn’t see the models**: The deployment user was missing read permission. It is now granted when a model is registered.

## Components
- **Settings in code**: Shows what changed, and who changed it.
- **Jenkins**: Runs the steps, one after another.
- **Databricks CLI**: Applies each change to the platform.
- **Databricks**: The platform that receives the change.

## Result
Every change follows the same path, with no manual steps.

## One branch for each environment
| Environment | Who gets in | What has to happen |
|---|---|---|
| Development | The developer | Work on a separate branch |
| Tests | Jenkins | A person approves the change |
| Production | Jenkins | Another approval, same steps |

## Code and models travel separately
| What travels | Who moves it | Why |
|---|---|---|
| The code | Jenkins, from the repository | It leaves a history |
| The model | MLflow, from the previous environment | It must be the same one that was tested |
| The permissions | Code, when it is registered | Read only, and only what’s needed |

## In more detail
- **The branch says what is installed**: Each environment is tied to a branch. To know what is in production you don’t have to go in and look: you read the branch, with who approved each change and when.
- **The first step**: Uploading the notebooks to development was done from each person’s computer, because the platform wasn’t connected to the repository yet. From there on, everything was automatic. What I learned: today I would start by connecting the platform to the repository.
- **Why Jenkins**: It was the company’s official tool and it had already passed its audits. Bringing in another one, even if it was newer, meant certifying it from the beginning.

## Tools
CI/CD · Jenkins · Databricks

## See also
- [[analytics-migration-to-databricks|Analytics Migration to Databricks]]
- [[mlops-orchestrator-on-databricks|MLOps Orchestrator on Databricks]]
- [[low-cost-cloud-base-for-a-store-site|Low-Cost Cloud Base for a Store Site]]
