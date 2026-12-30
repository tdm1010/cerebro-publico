---
id: electricity-market-data-automation
tipo: proyecto
titulo: Automatización de datos del mercado eléctrico
resumen: Datos que se juntan solos
claves: electricity, market, data, datos, mercado, electrico, mayorista, wholesale, collect, juntar, bots, robots, document, documentos, creation, crear, scraping, web, rutina, routine, billing, facturacion
origen: pagina
---

# Automatización de datos del mercado eléctrico

## Qué es
El mercado eléctrico mayorista de México tiene su propio sistema de información. Construí los bots que juntan sus datos y cuidé las bases. De ahí salían los reportes, los documentos y la facturación. Lo hice en Bravos Energía.

## El reto
El mercado publica cada día ofertas, precios y estados de cuenta. Bajarlos a mano quita tiempo y se presta a errores.

## Qué hice
- Construí bots que entran al sistema del mercado a ciertas horas y descargan la información.
- Cuidé la base de datos donde se guarda, con su historia.
- Escribí las reglas que unen el mercado con la operación de la empresa.
- Automaticé reportes, documentos y facturación desde esa misma base.

## Arquitectura, paso a paso
1. **A su hora**
   - Los bots entran (Python): A ciertas horas, sin que nadie tenga que acordarse. Sigue: El sistema del mercado.
   - El sistema del mercado (Ofertas y precios): Donde se publica cada día la información del mercado eléctrico de México. Sigue: Se guarda la historia.
2. **Orden**
   - Se guarda la historia (SQL Server): El mercado publica el día. La base guarda todos. Sigue: Las reglas, junto al dato.
   - Las reglas, junto al dato (T-SQL): Unen lo que viene del mercado con la operación de la empresa. Sigue: Reportes, Documentos y facturación, Pronósticos.
3. **Lo que sale solo**
   - Reportes (Diarios, semanales y mensuales): Para las empresas que participan en el mercado.
   - Documentos y facturación: Se llenan con lo que ya está en la base.
   - Pronósticos (Python + R): Aprenden de la misma historia.

## Por qué está hecha así
Con historia propia, el mismo dato sirve para reportes, facturación y pronósticos. Si solo se descargara, se perdería al día siguiente.

## Qué se decidió y por qué
- **Una base propia, y no solo archivos**: Da historia, y con historia se puede reportar y pronosticar.

## Resultado
Los reportes diarios, semanales y mensuales salían del mismo lugar, y esa historia alimentó a los pronósticos.

## Herramientas
Python · SQL

## Ver también
- [[usdm-clinical-study-pipeline|Pipeline de estudios clínicos USDM]]
- [[smart-meter-lakehouse|Lakehouse de medidores inteligentes]]
- [[global-financial-lakehouse|Lakehouse financiero global]]
- [[contact-center-data-platform|Plataforma de datos para contact center]]
- [[one-version-of-the-truth|Una sola versión de la verdad]]
