---
id: orderly-platform-shutdown
tipo: proyecto
titulo: Orderly Platform Shutdown
resumen: Back up, verify, turn off and then delete
claves: closing, cierre, cerrar, shut, down, apagar, decommission, offboarding, backup, respaldo, archive, archivo, handover, entrega
origen: pagina
---

# Orderly Platform Shutdown

## What it is
When a project ended, the code had to be handed over, the data kept and the spending stopped. I did it in days, and compared the main database with its copy, table by table, before turning it off. Dates: 2026.

## Project facts
- **Market**: Cloud operations
- **Company**: A company with a website, two databases and an AI agent in the cloud
- **Stage**: Done and verified
- **My role**: I did the inventory, the backups, the verification and the removal
- **Size**: 2 databases with 75 tables and 1.8 million rows, 6 code repositories and 475 files, in 4 days
- **Who it helps**: Any project that ends and has to be handed over without losing anything

## The challenge
Turning off is easy. The hard part is not losing data, not leaving visitors in front of an error and not leaving something charging.

## What I did
- I did the inventory, the plan, the backups, the verification and the removal on AWS.
- I moved the data to an open format that can be queried without a server running.
- I counted the rows on both sides, table by table.
- I removed the infrastructure in order, with the same code that created it.

## Architecture, step by step
1. **Take stock**
   - What there is and who owns it: Code, cloud, domain, email and messaging. Next: The code.
2. **Back up**
   - The code (Git): Full copy of each repository, verified before handing it over. Next: The data.
   - The data (RDS → Parquet): It moves to an open format that can still be queried without a server running. Next: Row by row.
3. **Verify**
   - Row by row (Amazon Athena): 45 of 45 tables matched between the original and the copy. Next: First, the visitors.
4. **Turn off**
   - First, the visitors (DNS): The address changes before turning off the server, so nobody finds an error. Next: Then, in order.
   - Then, in order (Terraform): From what depends to what supports. The other way around, it breaks. Next: An archive you can query.
5. **What remains**
   - An archive you can query (S3 + Athena): It costs a few dollars a month and the data is still there.

## Why it is built this way
Back up, verify, turn off and only then delete. Every step before the last one can be undone.

## What was decided and why
- **Change the address before turning off**: So that no visitor finds an error.
- **Remove with code, not by hand**: By hand, something always stays on.

## What went wrong and how it was solved
- **We turned off a server and another one appeared**: The system replaced it, as it was designed to do. The number of servers had to be set to zero.
- **Everything depends on something**: The site read data from the database. That forced the order: first the site, then the data and at the end the account.

## Result
45 of 45 tables matched. The archive can still be queried and costs a few dollars a month.

## Numbers
- **45 / 45** tables verified
- **1.8 M** rows that matched, table by table
- **94** resources removed with code from the closed account
- **5 → 1** encryption keys still in use
- **90** days during which the account could be reopened

## What I learned
Plan the exit from the start: who owns it, who has access and in what format it is handed over.

## What was checked before deleting
| What | How it was checked | Result |
|---|---|---|
| Main database | Rows counted in the original and the copy | 45 of 45 tables, 1.8 million rows |
| Website database | Export marked as complete | 30 tables, with no earlier count to compare |
| Website files | Number and size on both sides | 475 files, 221 MB, the same |
| Code | Git’s own check on each backup | 6 of 6 repositories, all branches |

## What was turned off, and in what order
| Step | What was removed | Why at that point |
|---|---|---|
| 1. Address | Visits go back to the previous site | So that nobody sees an error |
| 2. Website | 45 resources | It read data from the layer below |
| 3. Data | 16 resources | Nobody was using them anymore |
| 4. Account base | 33 resources | It held up everything else |
| 5. Account | The complete account | It could be reopened for 90 days |

## In more detail
- **The database with no earlier count**: The website database was private, and nobody counted its rows before exporting it. The export finished complete and there is a restorable backup, but there is no number to compare it with. The lesson is simple: count first, even if the database is small.
- **A small change that would have deleted an account**: Only the account’s contact email had to change. When it was changed in the code, the tool proposed deleting the account and creating another. A lock against deletion stopped it. The email was changed outside the code first, and then the code was matched to it.
- **What was still charging with nothing running**: With everything off, most of the bill was encryption keys: there were five and each one costs every month. More than 800 files were encrypted again in place and one key remained. Its automatic rotation was turned off too, because each new version adds a charge.
- **What each thing became**: The databases became files that are queried only when needed. The code moved to its new owner with its history. The website’s photos stayed in the archive. The AI agent is off, but it can be turned back on: it reads files, so it didn’t depend on any database.
- **When the tool says it failed and it didn’t**: Closing the account took effect, but the tool kept waiting for it to disappear from the list and ran out of time. Closed accounts stay visible for a while. The state was checked directly, and the account was taken out of the code without trying to delete it again.
- **What was left untested**: There are backups of both databases, and the data can be read. But a full restore wasn’t rehearsed: nobody rebuilt everything from zero and timed it. In a system that has to come back, I would do that test before turning off the original.

## Tools
Terraform · Amazon RDS · Amazon S3 · AWS Glue · Amazon Athena

## See also
- [[data-architecture-for-biopharma|Data Architecture for Biopharma]]
- [[data-lake-assessment-for-energy|Data Lake Assessment for Energy]]
- [[ml-platform-for-virus-images|ML Platform for Virus Images]]
- [[point-of-sale-that-works-offline|Point of Sale that Works Offline]]
- [[stock-referee|Stock Referee]]
- [[every-channel-one-case|Every Channel, One Case]]
