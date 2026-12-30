---
id: one-version-of-the-truth
tipo: proyecto
titulo: Una sola versión de la verdad
resumen: Una propuesta: que el reporte y el tablero coincidan
claves: truth, verdad, version, report, reporte, dashboard, tablero, mismatch, no, coincide, cuadra, cuadran, data, quality, calidad, de, datos, glue, athena, voice, analytics, analitica, de, voz, single, source, una, sola, fuente
origen: pagina
---

# Una sola versión de la verdad

## Qué es
En una empresa de analítica de voz, el reporte que se descargaba no coincidía con el tablero. Cuando dos números no cuadran, el cliente deja de creer en los dos. El equipo propuso que ambos salgan de la misma fuente. Fue una propuesta: no se construyó. Fechas: 2026.

## El reto
El reporte y el tablero salían de dos sistemas distintos, y había dos fechas que se podían tomar como la oficial.

## Qué hice
- El equipo buscó las causas antes de proponer la solución.
- Propusimos una sola versión final de los datos para el reporte y para el tablero.
- Agregamos reglas de calidad que revisan los datos, y avisos cuando algo no cuadra.
- Elegimos completar la plataforma que ya existía, sin rehacerla.

## Arquitectura, paso a paso
Es un diseño: no se construyó.
1. **Los datos**
   - Como llegan (Amazon S3): Se guarda el original, para poder volver a él. Sigue: Limpios.
   - Limpios (AWS Glue): Se corrigen los formatos antes de calcular algo. Sigue: La versión oficial.
2. **Una sola fuente**
   - La versión oficial (AWS Glue): Aquí se calculan los totales una vez, con una sola fecha oficial. Sigue: Revisa la calidad.
   - Revisa la calidad (Glue Data Quality): Las reglas revisan los datos y dejan un registro que se puede consultar. Sigue: El reporte, El tablero.
3. **Dos salidas**
   - El reporte (API Gateway + Athena): Consulta la versión oficial y entrega el archivo con un enlace temporal. Sigue: Ve el mismo número.
   - El tablero (QuickSight): Usa la misma versión y actualiza solo lo nuevo. Sigue: Ve el mismo número.
4. **El cliente**
   - Ve el mismo número: En el archivo y en la pantalla.

## En todo el sistema
- Métricas y avisos al equipo (CloudWatch + SNS)

## Por qué está hecha así
Dos reportes que calculan por separado terminan sin coincidir. Si el total se calcula una vez, no hay nada que conciliar.

## Qué se decidió y por qué
- **Una sola fuente para los dos**: Corregir por separado el reporte y el tablero dejaba el mismo problema para después.
- **Una sola fecha oficial**: Había dos. Con fechas distintas, dos totales correctos no coinciden.
- **Completar, y no rehacer**: La plataforma ya existía. Se agregó lo que faltaba.
- **No prometer tiempo real**: En cada tabla se decide si conviene una copia guardada o consultar directo.

## Qué podía fallar y cómo lo resuelve el diseño
- **Cada cliente tiene campos distintos**: Se señaló como una de las partes más difíciles, porque una sola fuente tiene que aceptar esas diferencias.
- **No había dónde probar**: No existía un ambiente de desarrollo. Sumar a la plataforma, sin rehacerla, reduce lo que se toca.

## Resultado
Se quedó en propuesta. No hay resultados medidos.

## Lo que aprendí
Si dos reportes calculan lo mismo por separado, tarde o temprano van a decir cosas distintas.

## Herramientas
AWS Glue · Glue Data Quality · Amazon Athena · AWS Lambda · Amazon API Gateway · Amazon S3 · Amazon QuickSight · Amazon CloudWatch

## Ver también
- [[usdm-clinical-study-pipeline|Pipeline de estudios clínicos USDM]]
- [[smart-meter-lakehouse|Lakehouse de medidores inteligentes]]
- [[global-financial-lakehouse|Lakehouse financiero global]]
- [[contact-center-data-platform|Plataforma de datos para contact center]]
- [[electricity-market-data-automation|Automatización de datos del mercado eléctrico]]
