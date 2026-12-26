---
id: mlops-orchestrator-on-databricks
tipo: proyecto
titulo: Orquestador de MLOps en Databricks
resumen: Meta: 2 meses en lugar de 6 a 9
origen: pagina
---

# Orquestador de MLOps en Databricks

## Qué es
Poner a trabajar un modelo de crédito nuevo tomaba de 6 a 9 meses, porque cada uno se certificaba desde cero. Ayudé a diseñar y construir la app que mueve los modelos entre ambientes y corre las predicciones cuando cambian los datos. Lo hice en DataKnow.

## El reto
Poner a trabajar un modelo de crédito nuevo tomaba de 6 a 9 meses, porque cada uno se construía y se certificaba desde cero.

## Qué hice
- Participé en el diseño y el desarrollo del orquestador, una app dentro de Databricks que coordina todos los pasos.
- Hicimos que exporte los modelos de un ambiente a otro, siempre por el mismo camino.
- Hicimos que las predicciones corran solas cuando se actualizan las capas del lakehouse.
- La idea: certificar la app una vez y reutilizarla con cada modelo nuevo.

## Arquitectura, paso a paso
1. Se actualizan las capas del lakehouse (Delta Lake)
2. Un orquestador se encarga (Databricks)
3. Lo que hace: Exporta los modelos entre ambientes (MLflow); Corre las predicciones
4. Un modelo nuevo trabajando antes

## Por qué está hecha así
La app se certifica una vez y se reutiliza, así cada modelo nuevo no empieza de cero.

## Componentes
- **Orquestador**: Decide qué corre y en qué orden.
- **MLflow**: Guarda cada versión de cada modelo.
- **Delta Lake**: Guarda los datos en capas. Cuando se actualizan, corren las predicciones.
- **Ambientes separados**: Permiten probar sin tocar lo que está en uso.
- **Databricks**: Donde viven los modelos y los datos.

## Resultado
La meta: un modelo nuevo trabajando en 2 meses, en lugar de 6 a 9.

## Más a fondo
- **De dónde salía la demora**: no era entrenar el modelo, era construir y certificar una app completa para cada uno. Certificar una sola app y reutilizarla ataca justo eso.
- **Qué dispara una predicción**: un evento en las capas del lakehouse. Cuando los datos se actualizan, corre sola.

## Herramientas
Databricks · MLOps · MLflow · Delta Lake

## Ver también
- [[analytics-migration-to-databricks|Migración de analítica a Databricks]]
- [[ci-cd-for-databricks|CI/CD para Databricks]]
