---
id: como-diseno-una-plataforma-de-datos
tipo: ideas
titulo: How I design a data platform
resumen: My technical decisions in data
claves: how do you design a data platform, how do you design a lakehouse, how do you design a data lake, medallion architecture, medallion, bronze silver gold, data quality, how do you validate data, how do you migrate, migrate pipelines, migration strategy, data warehouse or lakehouse
origen: a mano
---

# How I design a data platform

This is what I do in general, learned from several projects:

- **Layers.** Raw, clean and ready to use (bronze, silver and gold). The original is kept untouched, so everything else can be rebuilt.
- **One number, one meaning.** Every layer aggregates with the same functions. When each layer calculates its own way, totals stop matching.
- **Loading without duplicates.** With merge and upsert: what exists is updated and what is new is added, so a load can be repeated safely.
- **Quality.** Rules run on every load and leave a record. Loading, checking and publishing are separate steps, to stop a problem before it reaches the business.
- **Where each row comes from.** Each one says which file and which run it came from, and a test fails if a single one is lost.
- **Publishing by versions.** Whoever uses the data moves to the new version only when it is complete.
- **Migrating.** The old process and the new one run on the same data until they give identical results. Until then, the old one stays on.
- **Many markets or clients.** One process that reads each one's settings, instead of copying code.
- **Fewer tools.** One for transforming is easier to maintain than three.
- **Findable.** A catalog, because good data isn't enough if the business can't find it.

See also:
- [[global-financial-lakehouse|Global Financial Lakehouse]]
- [[smart-meter-lakehouse|Smart Meter Lakehouse]]
- [[pharmacy-data-platform|Pharmacy Data Platform]]
- [[data-governance-for-a-fintech|Data Governance for a Fintech]]
