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

## Ficha
- **Mercado**: Crédito
- **Empresa**: Una empresa de información crediticia
- **Hasta dónde llegó**: Construido en 2022
- **Mi papel**: Pasé el proceso y lo reescribí
- **Tamaño**: De cuatro semanas a un día
- **A quién le sirve**: Análisis que tardan días en un solo servidor

## El reto
El equipo de analítica avanzada corría su análisis en Python, en servidores Windows propios. Tardaba cuatro semanas.

## Qué hice
- Pasé el proceso completo a Databricks, una plataforma de datos en la nube.
- Reescribí sus pasos de Python a PySpark, para que muchas máquinas trabajen a la vez.
- Cubrí todo el camino: carga, estadística, correlaciones, nuevas categorías y modelos de clasificación.
- Dejé el proceso más confiable y robusto que en los servidores.

## Arquitectura, paso a paso
1. **Antes**
   - Una tarea tras otra (Servidores propios): Cada ciclo tardaba unas cuatro semanas. Si algo fallaba, había que volver a empezar. Sigue: Los archivos, en la nube.
2. **Carga**
   - Los archivos, en la nube (Amazon S3): Primero se eligió qué historia hacía falta, para no mover todo. Sigue: Muchas máquinas a la vez.
3. **En paralelo**
   - Muchas máquinas a la vez (Databricks + PySpark): Tomás reescribió el proceso para que el trabajo se reparta entre varias máquinas. Esto fue lo que lo hizo rápido. Sigue: Una variable a la vez.
4. **El análisis**
   - Una variable a la vez (Bivariado): ¿Cuánto ayuda cada dato a predecir? Fue la etapa más larga. Sigue: Todas contra todas.
   - Todas contra todas (Multivariado): Quita las que repiten información. Sigue: Grupos útiles.
   - Grupos útiles (Recategorización): Junta los valores que se comportan igual. Sigue: Listas para los modelos.
5. **Resultado**
   - Listas para los modelos (Clasificación): Con las variables elegidas. El ciclo completo tarda un día.

## Por qué está hecha así
Subir a la nube no acelera nada por sí solo. Lo que aceleró fue reescribir el proceso para que trabaje en paralelo.

## Qué se decidió y por qué
- **Reescribir y no solo mover**: El mismo código en la nube seguiría usando una sola máquina.
- **Migrar por etapas**: En el orden del análisis: carga, una variable a la vez, todas juntas y grupos.

## Componentes
- **Databricks**: La plataforma en la nube donde ahora corre el análisis.
- **PySpark**: Reparte el trabajo entre muchas máquinas.
- **Carga y limpieza**: Deja listos los datos antes del análisis.
- **Estadística y correlaciones**: Encuentran qué se relaciona con qué.
- **Modelos de clasificación**: Ponen cada registro en su grupo.

## Resultado
De cuatro semanas a un día.

## La migración, etapa por etapa
| Etapa | Qué contesta |
|---|---|
| Carga | ¿Qué historia hace falta? |
| Una variable a la vez | ¿Este dato ayuda a predecir? |
| Varias juntas | ¿Cuáles repiten lo mismo? |
| Nuevas categorías | ¿Cómo conviene agrupar los valores? |
| Modelos | ¿En qué grupo cae cada persona? |

## Qué lo aceleró y qué no
| Cambio | ¿Lo aceleró? |
|---|---|
| Subir el mismo código a la nube | No: sigue trabajando una máquina |
| Reescribirlo en PySpark | Sí: muchas máquinas trabajan a la vez |
| Separar almacén y cómputo | Ayuda: cada uno crece por su cuenta |

## Más a fondo
- **Subir a la nube no bastaba**: El mismo código de Python habría seguido usando una sola máquina, solo que rentada. Lo que cambió el tiempo fue reescribirlo para repartir el trabajo entre muchas. Por eso el proyecto fue más de reescribir que de mudar.
- **La etapa más pesada**: Comparar cada variable con lo que se quiere predecir fue lo que más trabajo llevó. Son muchas y cada una se revisa por separado. También es donde más ayuda repartir el trabajo entre máquinas.

## Herramientas
Databricks · PySpark

## Ver también
- [[mlops-orchestrator-on-databricks|Orquestador de MLOps en Databricks]]
- [[ci-cd-for-databricks|CI/CD para Databricks]]
- [[low-cost-cloud-base-for-a-store-site|Base de nube de bajo costo para una tienda]]
