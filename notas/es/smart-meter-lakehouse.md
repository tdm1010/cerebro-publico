---
id: smart-meter-lakehouse
tipo: proyecto
titulo: Lakehouse de medidores inteligentes
resumen: Una empresa eléctrica de Estados Unidos
origen: pagina
---

# Lakehouse de medidores inteligentes

## Qué es
De los archivos que llegan a S3 a las tablas que usa el negocio, todo en Databricks. Corregí reglas que agregaban mal entre capas y bajé los tiempos de procesamiento. Lo hice en EY.

## Ficha
- **Mercado**: Energía
- **Empresa**: Una compañía eléctrica, en EY
- **Hasta dónde llegó**: Construido
- **Mi papel**: De los archivos a las tablas del negocio
- **Tamaño**: Lecturas que llegan todo el día
- **A quién le sirve**: Negocios con sensores, medidores o máquinas

## El reto
Los medidores inteligentes de los hogares mandan lecturas todo el día. Cuando los archivos llegaban a la nube, algunas reglas de negocio no agregaban bien los datos entre una capa y la siguiente, y procesarlos tardaba demasiado.

## Qué hice
- Tomé los datos desde que los archivos planos llegaban a Amazon S3 hasta que quedaban listos para el negocio, todo en Databricks.
- Encontré las reglas de negocio que agregaban mal entre capas y las corregí.
- Estandaricé las funciones y agregaciones con window functions, que calculan sobre un grupo de lecturas sin perder el detalle.
- Cargué los datos con merge y upsert: lo que ya existe se actualiza y lo nuevo se agrega, sin duplicados.
- Diseñé los jobs, los clusters y su capacidad.
- Modelé las tablas de hechos y dimensiones, y revisé los datos en cada capa.

## Arquitectura, paso a paso
1. **Origen**
   - Lecturas de medidores (Archivos planos): Llegan como archivos, una y otra vez, todo el día. Sigue: Los archivos como llegaron.
2. **Llegada**
   - Los archivos como llegaron (Amazon S3): Se guarda el original, para poder volver a procesar todo. Sigue: Toma cada archivo nuevo.
   - Toma cada archivo nuevo (Auto Loader): Sabe cuáles ya leyó y solo toma los nuevos. Sigue: Actualiza sin duplicar.
3. **Capa por capa**
   - Actualiza sin duplicar (Merge · Delta Lake): Lo que ya existe se actualiza y lo nuevo se agrega. Sigue: Una sola forma de sumar.
   - Una sola forma de sumar (Window functions): Todas las capas agrupan las lecturas con las mismas funciones, así los números cuadran. Sigue: Hechos y dimensiones.
4. **Modelo**
   - Hechos y dimensiones (SQL): Tablas pensadas para las preguntas que hace el negocio. Sigue: Datos revisados para el negocio.
5. **Uso**
   - Datos revisados para el negocio: Los datos se revisan en cada capa antes de llegar aquí.

## En todo el sistema
- Jobs y clusters a la medida de cada carga (Databricks)
- Revisión de datos en cada capa

## Por qué está hecha así
Todas las capas agregan con las mismas funciones, así un número significa lo mismo de la primera capa a la última.

## Componentes
- **Amazon S3**: La capa landing, a donde llegan los archivos planos.
- **Auto Loader**: Mete cada archivo nuevo a Databricks conforme llega.
- **Capas de agregación**: Van de la lectura cruda al número que usa el negocio.
- **Window functions**: Una sola forma de agrupar las lecturas en el tiempo.
- **Merge / upsert**: Actualiza y agrega sin duplicar.
- **Jobs y clusters**: Deciden qué corre, cuándo y con cuánta potencia.
- **Hechos y dimensiones**: Las tablas que analiza el negocio.

## Resultado
Bajaron los tiempos de procesamiento, los números cuadran entre una capa y otra, y los procesos resisten mejor las caídas y las interrupciones.

## Qué estaba mal y qué hice
| Problema | Qué hice |
|---|---|
| Los números no cuadraban entre capas | Las mismas funciones en todas |
| Una lectura se podía sumar dos veces | Actualizar lo que existe y agregar lo nuevo |
| Procesar tardaba demasiado | Jobs y clusters a la medida de cada carga |

## Por qué pasa una lectura
| Capa | Qué guarda | Para qué sirve |
|---|---|---|
| Llegada | El archivo original | Volver a procesar todo si hace falta |
| Limpia | Lecturas sin duplicados | Confiar en el detalle |
| Negocio | Hechos y dimensiones | Contestar preguntas rápido |

## Herramientas
Databricks · SQL · Delta Lake · AWS

## Ver también
- [[usdm-clinical-study-pipeline|Pipeline de estudios clínicos USDM]]
- [[global-financial-lakehouse|Lakehouse financiero global]]
- [[contact-center-data-platform|Plataforma de datos para contact center]]
- [[electricity-market-data-automation|Automatización de datos del mercado eléctrico]]
- [[one-version-of-the-truth|Una sola versión de la verdad]]
