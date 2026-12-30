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

## Ficha
- **Mercado**: Consumo masivo global
- **Empresa**: Una empresa global de consumo
- **Hasta dónde llegó**: Migración y soporte, con comparación de antes y después
- **Mi papel**: Fui responsable de la conciliación de silver a gold
- **Tamaño**: Cientos de procesos en varios mercados
- **A quién le sirve**: Cualquier empresa que cambia de plataforma y no puede cambiar sus cifras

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
   - Listos para finanzas (Gold · PySpark): Ventas, costo de ventas y gastos operativos. La conciliación de silver a gold fue la parte de Tomás. Sigue: Antes y después, comparados.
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

## Qué cambió y qué no podía cambiar
| Parte | Antes | Después |
|---|---|---|
| El catálogo de tablas | Hive Metastore | Unity Catalog, con permisos por tabla |
| Dónde se consultan las tablas finales | En el almacén de antes | En la plataforma nueva |
| El código de cada mercado | Muchos notebooks a la medida | Un notebook que lee ajustes |
| Los resultados financieros | Las cifras conocidas | Las mismas cifras |

## Qué dicen los ajustes de cada mercado
| Ajuste | Qué contesta |
|---|---|
| Mercado | ¿De quién son los datos? |
| Flujo | ¿Ventas, costo de ventas o gastos operativos? |
| Banderas | ¿Qué se prende y qué no? |
| Rutas de las tablas | ¿De dónde lee y dónde escribe? |
| Orden de los pasos | ¿Qué corre primero y qué sigue? |

## Más a fondo
- **Una carga, paso a paso**: Los archivos llegan al almacén. Un orquestador arranca la carga y dice qué mercado y qué flujo toca. El notebook principal abre los ajustes de ese mercado, lee la lista de pasos y los corre en orden. Los datos pasan de crudos a limpios, y de ahí a las tablas financieras.
- **Escribir en los dos lados un tiempo**: Durante la migración, una bandera decidía dónde se escribían las tablas finales: en la plataforma de antes, en la nueva o en las dos. Así cada parte se podía mover cuando estuviera lista, sin un solo día en que todo tuviera que cambiar a la vez.
- **Archivos que vienen de personas**: No todo viene de un sistema. El negocio también sube archivos a mano con una app interna sencilla, y caen en el mismo almacén que los demás. De ahí siguen las mismas capas, así una cifra manual no se queda en un camino aparte.
- **Dónde termina silver y empieza gold**: Silver tiene datos limpios; gold tiene cifras que finanzas reconoce. Entre las dos hay un mapa que dice a qué concepto financiero va cada dato, y cambia según el mercado. En ese paso hice la conciliación, porque un mapa equivocado da un total que se ve bien y no lo es.
- **Menos copias, más cuidado**: Con un notebook por mercado, un arreglo se repite en cada copia. Con uno que lee ajustes, se arregla una vez. La otra cara es que un error ahí puede llegar a todos los mercados, así que comparar los resultados de antes y después deja de ser opcional.

## Herramientas
Azure Databricks · PySpark · Unity Catalog · Azure Data Factory

## Ver también
- [[usdm-clinical-study-pipeline|Pipeline de estudios clínicos USDM]]
- [[smart-meter-lakehouse|Lakehouse de medidores inteligentes]]
- [[contact-center-data-platform|Plataforma de datos para contact center]]
- [[electricity-market-data-automation|Automatización de datos del mercado eléctrico]]
- [[one-version-of-the-truth|Una sola versión de la verdad]]
