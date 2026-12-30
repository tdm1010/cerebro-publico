---
id: stock-referee
tipo: proyecto
titulo: Stock Referee
resumen: A design: don’t sell the same last box twice
claves: stock, inventory, inventario, existencias, referee, arbitro, reserve, reserva, apartar, last, box, ultima, caja, channels, canales, whatsapp, online, web, counter, mostrador, pharmacy, farmacia, consistency, consistencia, idempotency, dynamodb, streams
origen: pagina
---

# Stock Referee

## What it is
A pharmacy chain wanted to sell on WhatsApp, on its website and at the counter at the same time. If each channel believes it has the last box, it gets sold twice and a customer is let down. I designed who decides, and when. Dates: 2026.

## Project facts
- **Market**: Pharmacy retail
- **Company**: A pharmacy chain with its own stores that wanted to sell online too
- **Type of work**: Architecture design
- **My role**: I designed it and made the decisions
- **Size**: 3 sales channels and a single stock
- **Who it helps**: Any business that promises the same item in several places

## The challenge
The store knows what is on the shelf, but the website and WhatsApp find out later. In those seconds, two people can buy the same thing.

## What I did
- I designed the solution and made the decisions.
- I separated two responsibilities: the store decides what physically exists, and the referee decides what can be promised online.
- I made WhatsApp and the website ask the referee, without touching the database.
- I had the first design reviewed to look for its flaws, and I corrected it.

## Architecture, step by step
It is an architecture design.
1. **The store**
   - The shelf has the last word (SQLite): Each store has its own database. What is physically there is decided here. Next: Reports each movement.
   - Reports each movement (Change capture): Each sale and each delivery is sent to the cloud. Next: Updates the copy.
2. **The copy**
   - Updates the copy (AWS Lambda): The goal was to be less than 10 seconds behind. Next: Answers “is there any?”.
   - Answers “is there any?” (DynamoDB): A view made to answer fast, without asking the store each time. Next: Reserves the box.
3. **The referee**
   - WhatsApp and web ask (AgentCore Gateway): They can only do two things: check availability and reserve. Next: Reserves the box.
   - Reserves the box (DynamoDB): It takes what the store has, subtracts what is already reserved and leaves a safety margin. Next: Announces the reservation.
4. **The order**
   - Announces the reservation (EventBridge): The order starts only when the reservation is confirmed. Next: Finds which store delivers.
   - Finds which store delivers (Order service): It follows each status. If a store says no, it looks for another one.

## Across the whole system
- A repeated message doesn’t count twice
- Each reservation has an expiry time

## Why it is built this way
Two systems can’t have the last word on the same thing. The store has it on the shelf, and the referee on what is promised online.

## What was decided and why
- **Two authorities, each over something different**: The store has the last word on the shelf, and the referee on what is promised online. A separate copy of the stock for WhatsApp was ruled out, because it broke that guarantee.
- **Reserve the whole cart or nothing**: A half-reserved cart leaves boxes stuck. And since WhatsApp can repeat a message, each request carries a key so it isn’t counted twice.
- **The reservation carries its expiry time**: The database can also delete expired data by itself, but it may take a long time. That is why the time is checked and not the deletion.
- **The order, separate from the agent**: A conversation lasts minutes. An order lasts hours, with retries and changes of store.

## What could fail and how the design handles it
- **The first design had forgotten the store**: A review looking for flaws found that nobody had defined how the store finds out about an order and answers. It was added to the design.
- **The box isn’t on the shelf**: The physical stock is sometimes wrong. That is why a store’s “no” is part of the normal flow, and the order looks for another one.

## Result
An architecture with each decision in writing. A review that looked for its flaws made it better: it also defines how the store finds out about an order and how it answers.

## Numbers
- **10–15 min** a reservation lasts without payment, by design
- **< 50 ms** target to set a box aside
- **48 h** the database can take to delete what expired

## What I learned
When two systems can promise the same thing, first decide which one has the last word.

## The four endings of a reservation
| Ending | What triggers it | What happens to the box |
|---|---|---|
| Paid | The payment arrives on time | It becomes a firm sale |
| Cancelled | The customer changes their mind | It can be promised again |
| Expired | 10 to 15 minutes pass without payment | It can be promised again |
| Rejected | The store doesn’t find it on the shelf | It is released and another store is sought |

## Why copying faster isn’t enough
| Option | What it does well | What it lacks |
|---|---|---|
| Copy the stock faster | Makes the risky moment shorter | Two people can still coincide |
| One copy per channel | Each channel answers quickly | Nobody decides who came first |
| In-memory storage (Redis) | It is the fastest | A failure can erase reservations |
| Lock the row in the central database | Doesn’t sell the box twice | Lines form for popular products |
| Write only if enough is left (chosen) | The second person gets a clear no | Needs a cushion for the counter |

## In more detail
- **Two people, one box, step by step**: One person asks on WhatsApp and another on the website, almost at the same time. Both see that one is left. Both requests reach the referee, which handles them one at a time. The first sets the box aside. The second gets a no and the option of another nearby store, before paying.
- **The counter doesn’t ask for permission**: Whoever is at the counter already has the box in hand, so the sale is never blocked: it sells and then reports. Online it is the other way around, because it promises something it can’t see. There, it sets aside first and promises afterwards.
- **How big the cushion should be**: It depends on two things: how long the store’s notice may take and how fast that product sells. In a pharmacy it should be larger, because a medicine can’t simply be swapped for a similar one if it runs out. The exact number comes from measuring those two things in each store.
- **The box nobody bought and nobody could buy**: The database can delete expired reservations by itself, but it may take up to 48 hours. Meanwhile the box would look taken. That is why the design checks the time on each operation, and a task that runs about every minute returns what has expired.
- **The limit isn’t in the software**: The industry sources I consulted put physical stock accuracy at around 65% when there are no radio tags. The referee can take perfect care of a number, but if the shelf was counted wrong, the number is wrong. To improve that, you have to count better.
- **Build it or buy it**: The design proposes building the referee. The order service, which picks a store, tracks each state and looks for another if one says no, already exists as a product from several vendors. My recommendation was to evaluate buying it.

## Tools
SQLite · DynamoDB · DynamoDB Streams · Amazon EventBridge · AWS Lambda · Amazon Bedrock AgentCore

## See also
- [[data-architecture-for-biopharma|Data Architecture for Biopharma]]
- [[data-lake-assessment-for-energy|Data Lake Assessment for Energy]]
- [[ml-platform-for-virus-images|ML Platform for Virus Images]]
- [[point-of-sale-that-works-offline|Point of Sale that Works Offline]]
- [[orderly-platform-shutdown|Orderly Platform Shutdown]]
- [[every-channel-one-case|Every Channel, One Case]]
