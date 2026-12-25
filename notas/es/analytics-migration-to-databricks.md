---
id: analytics-migration-to-databricks
tipo: proyecto
titulo: Migración de analítica a Databricks
resumen: De 4 semanas a 1 día
origen: pagina
---

# Migración de analítica a Databricks

## Qué es
El equipo de analítica avanzada corría su análisis en servidores Windows propios y tardaba cuatro semanas. Lo pasé a Databricks, una plataforma de datos en la nube, y ahora tarda un día. Lo hice en DataKnow.

## El reto
El equipo de analítica avanzada corría su análisis en Python, en servidores Windows propios. Tardaba cuatro semanas.

## Qué hice
- Pasé el proceso completo a Databricks, una plataforma de datos en la nube.
- Reescribí sus pasos de Python a PySpark, para que muchas máquinas trabajen a la vez.
- Cubrí todo el camino: carga, estadística, correlaciones, nuevas categorías y modelos de clasificación.
- Dejé el proceso más confiable y robusto que en los servidores.

## Arquitectura, paso a paso
1. El análisis corría en servidores Windows (Python)
2. Se pasó a la nube (Databricks)
3. Muchas máquinas a la vez: Preparan los datos (PySpark); Calculan estadística y correlaciones; Corren los modelos de clasificación
4. El análisis, listo (1 día)

## Por qué está hecha así
Un servidor hace el trabajo en fila. Muchas máquinas se lo reparten y lo hacen a la vez.

## Componentes
- **Databricks**: La plataforma en la nube donde ahora corre el análisis.
- **PySpark**: Reparte el trabajo entre muchas máquinas.
- **Carga y limpieza**: Deja listos los datos antes del análisis.
- **Estadística y correlaciones**: Encuentran qué se relaciona con qué.
- **Modelos de clasificación**: Ponen cada registro en su grupo.

## Resultado
De cuatro semanas a un día.

## Herramientas
Databricks · PySpark

## Ver también
- [[mlops-orchestrator-on-databricks|Orquestador de MLOps en Databricks]]
- [[ci-cd-for-databricks|CI/CD para Databricks]]
