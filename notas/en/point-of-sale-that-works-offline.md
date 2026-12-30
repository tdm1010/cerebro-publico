---
id: point-of-sale-that-works-offline
tipo: proyecto
titulo: Point of Sale that Works Offline
resumen: A design: the sale never waits for the cloud
claves: erp, pos, point, of, sale, punto, de, venta, offline, sin, internet, pharmacy, farmacia, tienda, sucursal, sqlite, cash, register, caja
origen: pagina
---

# Point of Sale that Works Offline

## What it is
A pharmacy chain wanted its own system for its stores, with central control. I designed the architecture so that each store can sell even without internet and the cloud coordinates. Dates: 2026.

## Project facts
- **Market**: Pharmacy retail
- **Company**: A pharmacy chain that wanted its own system in its stores
- **Type of work**: Architecture design
- **My role**: I designed the architecture
- **Size**: 7 sessions with those who run the current system and a plan of 244 tasks in 15 milestones
- **Who it helps**: Any chain of stores that can’t stop charging when the internet goes down

## The challenge
Changing something meant going store by store. And a pharmacy can’t stop selling because the internet went down.

## What I did
- I wrote the architecture, the research and the migration plan.
- I put a local server in each store, so that two registers don’t sell the same last piece.
- I designed the update in groups: first a test, then a few stores and then all of them.
- I planned a gradual migration, store by store, with both systems working at the same time.

## Architecture, step by step
It is an architecture design.
1. **In the store**
   - The registers (They sell with no internet): A sale never waits for the cloud. Next: A local server.
   - A local server (.NET + SQLite): So two registers don’t sell the same last piece. Next: List of pending sales, Continuous backup.
2. **When there is a connection**
   - List of pending sales (In order): Each sale is sent when the connection returns. If something fails, it stops and warns. Next: The central database.
   - Continuous backup (Litestream + S3): If the store’s computer breaks, almost nothing is lost.
3. **Central**
   - The central database (Aurora PostgreSQL): Catalogs and prices are changed only here. That way there are no conflicts. Next: Reports, Updates in rings.
   - Reports (Iceberg + dbt): The analysis doesn’t slow down the sale.
4. **Hundreds of computers**
   - Updates in rings (Intune): First a test, then a few stores and then all of them.

## Why it is built this way
The cloud coordinates, but it doesn’t authorize each sale. A store can’t stop because the internet went down.

## What was decided and why
- **A server in each store**: The accepted risk: if it fails, it affects the whole store. It is offset with a battery and continuous backup.
- **The store never changes the main catalogs**: That way there are no conflicts when syncing.
- **Buy the invoicing and the card terminal**: Not everything is worth building.

## Result
An architecture, a step-by-step migration plan and an estimate. Seven sessions with the people who operate the current system corrected several of my assumptions, and the design changed with them.

## Numbers
- **7** sessions with those who run the system
- **244** tasks in the plan, 37 without an estimate
- **7.5 GB** the central database, smaller than expected

## What I learned
A sync that fails silently is worse than one that stops.

## What we believed and what we found
| What the design assumed | What we found | What changed |
|---|---|---|
| The invoice comes out with the sale | The customer asks for it later | A separate invoicing portal |
| The device manager was already paid for | It wasn’t | Review the tool and its cost |
| There was a connected card terminal | There wasn’t one | Integrating it became new work |
| Customer data had to be cleaned | Shoppers weren’t being identified | First capture it, with permission |
| Moving stock was a single task | It was a whole module | Five priority functions |

## The two architectures on the table
| Question | Installed program | Web application |
|---|---|---|
| Where does it save the sale? | On the store’s server | In the browser or on a local server |
| How is it updated? | Computer by computer, in groups | From a central server |
| What does it run on? | Windows | Windows, Linux or tablets |
| And printers and scanners? | Direct access | Possible, but had to be tested |
| Do two registers share stock? | Yes, through the local server | Not solved without a local server |

## In more detail
- **A sale without internet, step by step**: The register charges and the store’s server saves the sale right there. It also writes it on a list of pending items. The customer leaves with their receipt. When the connection returns, the list is sent in order, and each sale carries a key so that a retry doesn’t count it twice.
- **No internet and no power are different**: For the internet, saving locally is enough: the goal of the design is to last up to a month. For power, software can’t help. It needs a battery, plus a database that doesn’t break if it shuts down in the middle of a sale.
- **The change, in four stages**: First, copy the current data without touching anything. Second, reorganize it into an own model. Third, keep that copy current all the time. Fourth, store by store, run both systems at once and compare them. Only the last stage touches the operation, and it could be undone.
- **An estimate that doesn’t make things up**: Purchasing went from 9 to 23 tasks once we saw how it really worked. That is why, of the 244 tasks in the plan, 37 were marked without a number: they came up in the sessions and had to be understood better first. It is better to say so than to make up an estimate.
- **The cloud was the easy part**: The central database was small: 7.5 GB, and about 5 of them useful. The hard part was in the stores: knowing which version each computer runs, updating it without stopping sales and getting back its data if a disk burns out.
- **The web version, and what it has to solve**: The people who run the current system proposed a web version, and in the last session the group leaned toward it. The design puts in writing the question that version has to solve first: how two registers in the same store share the last piece if each one saves in its own browser.

## Tools
.NET · SQLite · Litestream · Aurora PostgreSQL · Amazon EventBridge · Apache Iceberg

## See also
- [[data-architecture-for-biopharma|Data Architecture for Biopharma]]
- [[data-lake-assessment-for-energy|Data Lake Assessment for Energy]]
- [[ml-platform-for-virus-images|ML Platform for Virus Images]]
- [[orderly-platform-shutdown|Orderly Platform Shutdown]]
- [[stock-referee|Stock Referee]]
- [[every-channel-one-case|Every Channel, One Case]]
