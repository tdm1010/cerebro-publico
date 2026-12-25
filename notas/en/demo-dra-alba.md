---
id: demo-dra-alba
tipo: demo
titulo: Dr. Alba demo
resumen: Text an invented pharmacy, like on WhatsApp
origen: a mano
---

# Dr. Alba demo

It is a copy you can try of the [[whatsapp-health-agent|WhatsApp Health Agent]]. The pharmacy is called Farmacia del Parque and it does not exist.

## What you can do
- Tell her what hurts. She asks for what is missing (age, allergies) and guides you with health notes.
- Ask which product they have. She searches an invented catalog and never names anything that isn’t in it.
- Ask for the nearest branch, or one with a clinic, a lab or open 24 hours.

## How it is built
1. Before calling the AI, code checks whether the message sounds like an emergency. If so, it sends you to the ER without waiting for the AI.
2. Claude searches the health notes, the catalog and the branches with three tools.
3. The catalog itself removes what clashes with allergies, pregnancy or age. It doesn’t depend on the AI remembering.
4. Before showing the answer, code checks that it has no doses.

## Where the advice comes from
The health notes are written in my own words from public sources: MedlinePlus, the CDC and NIDDK. Each one has its link. The demo guides, it doesn’t diagnose and it doesn’t replace a doctor.

## What is the same and what is not
Same three searches, same safety rules in code and same tone. It doesn’t use the catalog, the branches or the conversations of the original project: here all of that is invented.
