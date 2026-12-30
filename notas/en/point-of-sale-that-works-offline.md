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
A pharmacy chain wanted its own system for its stores, with central control. I designed the architecture so that each store sells even without internet and the cloud coordinates. It is a design: it wasn’t built. Dates: 2026.

## The challenge
Changing something meant going store by store. And a pharmacy can’t stop selling because the internet went down.

## What I did
- I wrote the architecture, the research and the migration plan.
- I put a local server in each store, so that two registers don’t sell the same last piece.
- I designed the update in groups: first a test, then a few stores and then all of them.
- I planned a gradual migration, store by store, with both systems working at the same time.

## Architecture, step by step
It is a design: it was not built.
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
It ended in an architecture, a plan and an estimate. Seven sessions with the people who operate the current system knocked down several of my assumptions before writing code.

## What I learned
A sync that fails silently is worse than one that stops.

## Tools
.NET · SQLite · Litestream · Aurora PostgreSQL · Amazon EventBridge · Apache Iceberg

## See also
- [[data-architecture-for-biopharma|Data Architecture for Biopharma]]
- [[data-lake-assessment-for-energy|Data Lake Assessment for Energy]]
- [[ml-platform-for-virus-images|ML Platform for Virus Images]]
- [[orderly-platform-shutdown|Orderly Platform Shutdown]]
- [[stock-referee|Stock Referee]]
- [[every-channel-one-case|Every Channel, One Case]]
