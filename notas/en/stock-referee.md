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
A pharmacy chain wanted to sell on WhatsApp, on its website and at the counter at the same time. If each channel believes it has the last box, it gets sold twice and a customer is let down. I designed who decides, and when. It is a design: it wasn’t built. Dates: 2026.

## The challenge
The store knows what is on the shelf, but the website and WhatsApp find out later. In those seconds, two people can buy the same thing.

## What I did
- I designed the solution and made the decisions.
- I separated two responsibilities: the store decides what physically exists, and the referee decides what can be promised online.
- I made WhatsApp and the website ask the referee, without touching the database.
- I had the first design reviewed to look for its flaws, and I corrected it.

## Architecture, step by step
It is a design: it was not built.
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
It stayed as a design, with its decisions in writing. There are no results, because it wasn’t built.

## What I learned
When two systems can promise the same thing, first decide which one has the last word.

## Tools
SQLite · DynamoDB · DynamoDB Streams · Amazon EventBridge · AWS Lambda · Amazon Bedrock AgentCore

## See also
- [[data-architecture-for-biopharma|Data Architecture for Biopharma]]
- [[data-lake-assessment-for-energy|Data Lake Assessment for Energy]]
- [[ml-platform-for-virus-images|ML Platform for Virus Images]]
- [[point-of-sale-that-works-offline|Point of Sale that Works Offline]]
- [[orderly-platform-shutdown|Orderly Platform Shutdown]]
- [[every-channel-one-case|Every Channel, One Case]]
