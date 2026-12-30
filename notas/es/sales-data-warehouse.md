---
id: sales-data-warehouse
tipo: proyecto
titulo: Data warehouse de ventas
resumen: De Excel a mano a un reporte ya hecho
claves: salesforce, redshift, warehouse, almacen, power, bi, sales, ventas, excel, csv, stored, procedures, procedimientos, pharmaceutical, farmaceutica
origen: pagina
---

# Data warehouse de ventas

## Qué es
En una farmacéutica, cada analista bajaba archivos de ventas y los transformaba a mano en Excel. Ayudé a construir el almacén donde las reglas viven en un solo lugar y el reporte llega listo. Lo hice en DataKnow.

## Ficha
- **Mercado**: Farmacéutica, ventas
- **Empresa**: Una farmacéutica
- **Hasta dónde llegó**: Construido
- **Mi papel**: Mapeo, migración y reglas de los datos
- **Tamaño**: Cientos de tablas en unas pocas; 4 tipos de usuario
- **A quién le sirve**: Equipos de ventas donde cada quien tiene su Excel

## El reto
Con las reglas en el Excel de cada quien, dos personas podían dar dos números distintos. Y armar cada reporte se llevaba buena parte del día.

## Qué hice
- Hice el mapeo y la migración de los datos.
- Escribí las reglas en SQL, dentro del almacén.
- Junté cientos de tablas en unas pocas, para agrupar clientes y vendedores.
- Conecté el almacén con Power BI.

## Arquitectura, paso a paso
1. **Origen**
   - Los datos de ventas (Salesforce): Cada analista bajaba archivos y los transformaba a mano en Excel. Sigue: Llegan los archivos.
2. **Entrada**
   - Llegan los archivos (Amazon S3): En un solo lugar y con su historia. Sigue: Se revisan antes de cargar.
   - Se revisan antes de cargar (AWS Lambda): Un archivo malo no entra, y avisa. Sigue: Esperan su turno.
3. **Proceso**
   - Esperan su turno (Amazon SQS): La fila guarda qué falta procesar. Sigue: Un paso tras otro.
   - Un paso tras otro (Step Functions): Si uno falla, el siguiente no arranca. Sigue: Cientos de tablas, en unas pocas.
4. **Almacén**
   - Cientos de tablas, en unas pocas (Amazon Redshift): Las reglas viven aquí, en procedimientos almacenados, y no en el Excel de cada quien. Sigue: El reporte ya está hecho.
5. **Uso**
   - El reporte ya está hecho (Power BI): Recibe los datos ya listos.

## En todo el sistema
- Cuatro tipos de usuario
- Un aviso por cada archivo (Amazon SNS)

## Por qué está hecha así
Con las reglas en un solo lugar, dos personas que preguntan lo mismo reciben el mismo número.

## Qué se decidió y por qué
- **Las reglas, dentro del almacén**: Y no en el reporte. Así, cualquier herramienta ve el mismo número.
- **Revisar antes de cargar**: Un archivo malo no entra.
- **Pocas tablas anchas**: Cientos de tablas son difíciles de usar para quien solo quiere contestar una pregunta.

## Resultado
Los reportes dejaron de hacerse a mano y todos ven el mismo número.

## El día de un analista, antes y después
| Tarea | Antes | Después |
|---|---|---|
| Conseguir los datos | Bajar archivos uno por uno | Llegan a un solo lugar |
| Aplicar las reglas | En el Excel de cada quien | En el almacén |
| Detectar un archivo malo | Cuando el reporte salía mal | Antes de cargarlo |
| Armar el reporte | Cada vez, a mano | Está listo en Power BI |

## Más a fondo
- **Por qué una fila entre archivos**: Varios archivos pueden llegar al mismo tiempo. La fila hace que esperen su turno y guarda qué falta. Si algo se detiene, sigue donde iba, sin que nadie tenga que acordarse.

## Herramientas
Amazon Redshift · AWS Step Functions · AWS Lambda · Amazon SQS · Amazon S3 · SQL · Power BI

## Ver también
- [[finops-dashboards-on-aws|Tableros de FinOps en AWS]]
- [[e-commerce-data-lake|Data lake de e-commerce]]
- [[pharmacy-data-platform|Plataforma de datos para farmacias]]
- [[ask-your-dashboard|Pregúntale a tu tablero]]
- [[sales-counter-copilot|Copiloto del mostrador]]
