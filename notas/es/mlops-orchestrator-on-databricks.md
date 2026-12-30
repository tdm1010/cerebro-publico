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

## Ficha
- **Mercado**: Crédito
- **Empresa**: Una empresa de información crediticia
- **Hasta dónde llegó**: Desplegado en producción en octubre de 2023
- **Mi papel**: Parte del diseño y del desarrollo
- **Tamaño**: Dos modelos integrados, tres ambientes
- **A quién le sirve**: Empresas donde cada modelo nuevo empieza de cero

## El reto
Poner a trabajar un modelo de crédito nuevo tomaba de 6 a 9 meses, porque cada uno se construía y se certificaba desde cero.

## Qué hice
- Participé en el diseño y el desarrollo del orquestador, una app dentro de Databricks que coordina todos los pasos.
- Hicimos que exporte los modelos de un ambiente a otro, siempre por el mismo camino.
- Hicimos que las predicciones corran solas cuando se actualizan las capas del lakehouse.
- La idea: certificar la app una vez y reutilizarla con cada modelo nuevo.

## Arquitectura, paso a paso
1. **Algo cambia**
   - Llegan datos nuevos (S3 + Lambda): La llegada del archivo arranca todo. Sigue: Una app para todos los modelos.
2. **Orquestador**
   - Una app para todos los modelos (Databricks): Se certifica una sola vez. Un modelo nuevo es una configuración nueva. Sigue: Variables listas para usar.
   - Los ajustes de cada modelo (Configuración): Qué tablas, qué llaves, qué variables y qué correr. Sigue: Una app para todos los modelos.
3. **Solo lo que cambió**
   - Variables listas para usar (Feature Store): Compara y actualiza solo a las personas cuyos datos cambiaron. Sigue: Califica.
   - Califica (MLflow + PySpark): El modelo viaja con su receta: para calificar basta la lista de personas. Sigue: La última calificación.
4. **Entrega**
   - La última calificación (Delta Lake): Una tabla con la última de cada persona. Sigue: En línea o en archivo.
   - En línea o en archivo (API Gateway + DynamoDB): El mismo resultado alimenta las dos.

## En todo el sistema
- El mismo modelo pasa de un ambiente a otro (MLflow Registry)
- Desarrollo, pruebas y producción, separados
- Cada cambio pasa por revisión (Jenkins)

## Por qué está hecha así
Lo que tardaba meses no era el modelo sino certificar cada aplicación. Con una sola app, se certifica una vez.

## Qué se decidió y por qué
- **Mover el modelo, no volver a entrenarlo**: Lo que se probó es lo que se usa.
- **Ajustes en lugar de código**: Agregar un modelo es declarar sus tablas y sus variables.
- **Procesar solo lo que cambió**: Son decenas de millones de personas: no tiene sentido recalcular a todas cada vez.

## Qué salió mal y cómo se resolvió
- **Los valores vacíos escondían cambios**: La comparación no trataba dos vacíos como iguales. Se cambió la forma de comparar.
- **Librerías que no coincidían**: Entre el entrenamiento y el uso. El registro de modelos lo avisó.

## Componentes
- **Orquestador**: Decide qué corre y en qué orden.
- **MLflow**: Guarda cada versión de cada modelo.
- **Delta Lake**: Guarda los datos en capas. Cuando se actualizan, corren las predicciones.
- **Ambientes separados**: Permiten probar sin tocar lo que está en uso.
- **Databricks**: Donde viven los modelos y los datos.

## Resultado
La meta: un modelo nuevo trabajando en 2 meses, en lugar de 6 a 9.

## Qué necesita un modelo nuevo
| Paso | Antes | Con el orquestador |
|---|---|---|
| La aplicación | Construir una por modelo | La misma para todos |
| La certificación | Desde cero, cada vez | Una vez |
| Las variables | Se preparaban otra vez | Se toman del Feature Store |
| Lo que es nuevo | Casi todo | El modelo y su configuración |

## Qué corre cuando cambian los datos
| Paso | Qué hace |
|---|---|
| Comparar | Encuentra solo lo que cambió |
| Actualizar | Deja listas las variables |
| Revisar el modelo | Registra la versión nueva, si la hay |
| Calificar | Solo a las personas con cambios |
| Publicar | Deja la última calificación lista para consultar |

## Más a fondo
- **De dónde salía la demora**: no era entrenar el modelo, era construir y certificar una app completa para cada uno. Certificar una sola app y reutilizarla ataca justo eso.
- **Qué dispara una predicción**: un evento en las capas del lakehouse. Cuando los datos se actualizan, corre sola.
- **Solo lo que cambió**: La tabla tenía decenas de millones de personas. Calificar a todas cada vez era lento y caro, así que el proceso compara lo nuevo con lo que ya tenía y trabaja solo con quienes cambiaron. En una corrida sin cambios terminó en unos 7 minutos.
- **El vacío que escondía cambios**: Al comparar dos tablas, la forma de siempre no trata dos vacíos como iguales. Escondía unos cambios e inventaba otros. Cambiamos la forma de comparar y dejamos la razón escrita en el código.
- **El modelo se mueve, no se vuelve a entrenar**: Entre ambientes viaja el mismo modelo. Si se entrenara otra vez en cada uno, lo que llega a producción no sería lo que se probó. Al llegar, se prueba con un ejemplo guardado.
- **Del diseño a producción**: La plataforma pasó del diseño a producción en unos cinco meses de 2023. Los dos meses por cada modelo nuevo eran la meta; no tengo una medición.

## Herramientas
Databricks · MLOps · MLflow · Delta Lake

## Ver también
- [[analytics-migration-to-databricks|Migración de analítica a Databricks]]
- [[ci-cd-for-databricks|CI/CD para Databricks]]
- [[low-cost-cloud-base-for-a-store-site|Base de nube de bajo costo para una tienda]]
