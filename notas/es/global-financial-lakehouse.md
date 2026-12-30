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
1. **Arranque**
   - Cada carga arranca sola (Azure Data Factory): Arranca la carga y le pasa sus ajustes. Sigue: Un proceso para todos los mercados.
2. **Orquestador**
   - Un proceso para todos los mercados (Databricks): Lee qué correr y en qué orden. Un proceso hace el trabajo de muchos a la medida. Sigue: Datos limpios.
   - Los ajustes de cada mercado (Metadatos): Un mercado nuevo es una configuración nueva, no código nuevo. Sigue: Un proceso para todos los mercados.
3. **Capas**
   - Datos limpios (Silver · PySpark): Los mismos nombres y formatos para todos los mercados. Sigue: Listos para finanzas.
   - Listos para finanzas (Gold · PySpark): Ventas, costo de ventas y gastos operativos. La conciliación de silver a gold fue mi parte. Sigue: Antes y después, comparados.
4. **Validación**
   - Antes y después, comparados (Validación A/B): El proceso de antes y el nuevo corren con los mismos datos, y cada diferencia se explica. Sigue: Números idénticos.
5. **Resultado**
   - Números idénticos: Solo entonces se apaga el de antes.

## En todo el sistema
- Quién puede usar cada tabla (Unity Catalog)
- Los datos viven en Azure (Azure)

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
- [[contact-center-data-platform|Plataforma de datos para contact center]]
- [[electricity-market-data-automation|Automatización de datos del mercado eléctrico]]
- [[one-version-of-the-truth|Una sola versión de la verdad]]
