---
id: global-financial-lakehouse
tipo: proyecto
titulo: Lakehouse financiero global
resumen: Plataforma nueva, los mismos números
origen: pagina
---

# Lakehouse financiero global

## Qué es
Una empresa global de consumo movió a una plataforma nueva los datos de su planeación financiera. Yo llevé la conciliación de silver a gold, y comparé los resultados de antes y los nuevos hasta que fueron idénticos. Fechas: 2025 – 2026.

## El reto
Una empresa global de consumo pasaba a una plataforma nueva los datos de su planeación financiera. Cientos de procesos en varios mercados tenían que seguir dando los mismos resultados.

## Qué hice
- Fui responsable de la conciliación de silver a gold, de los datos limpios a los listos para finanzas.
- Pasé procesos de Hive Metastore a Unity Catalog, el catálogo que controla quién usa cada tabla.
- Validé con una comparación A/B: el proceso de antes y el nuevo corren con los mismos datos hasta que los resultados son idénticos.
- Trabajé con un framework que lee los ajustes de cada mercado, así un proceso hace el trabajo de muchos hechos a la medida.
- Cubrí ventas, costo de ventas y gastos operativos.

## Arquitectura, paso a paso
1. Cada carga arranca sola (Azure Data Factory)
2. Un orquestador lee los ajustes de cada mercado (Databricks)
3. Dos capas: Datos limpios (Silver); Listos para finanzas (Gold)
4. Resultados de antes y de ahora, comparados (Validación A/B)
5. Números idénticos

## Por qué está hecha así
Un solo juego de pasos lee los ajustes de cada mercado, así no hay código a la medida para cada uno.

## Componentes
- **Azure Data Factory**: Arranca cada carga y le pasa sus ajustes.
- **Azure Databricks**: Procesa los datos de todos los mercados, en capas bronze, silver y gold.
- **Ajustes de cada mercado**: Le dicen al proceso qué pasos correr, sin código a la medida.
- **PySpark**: Transforma los datos y compara los dos resultados.
- **Unity Catalog**: Mantiene en orden las tablas y decide quién puede usarlas.

## Resultado
Una plataforma nueva con números idénticos.

## Herramientas
Azure Databricks · PySpark · Unity Catalog · Azure Data Factory

## Ver también
- [[usdm-clinical-study-pipeline|Pipeline de estudios clínicos USDM]]
- [[smart-meter-lakehouse|Lakehouse de medidores inteligentes]]
