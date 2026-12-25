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
1. Llegan los archivos planos (Amazon S3)
2. Entra cada archivo nuevo (Auto Loader)
3. Capa por capa, en Databricks: Actualizar y agregar, sin duplicar (Merge / upsert); Reglas de negocio y agregaciones (Window functions)
4. Tablas de hechos y dimensiones (SQL)
5. Datos revisados, listos para el negocio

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

## Herramientas
Databricks · SQL · Delta Lake · AWS

## Ver también
- [[usdm-clinical-study-pipeline|Pipeline de estudios clínicos USDM]]
- [[global-financial-lakehouse|Lakehouse financiero global]]
