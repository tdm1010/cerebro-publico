---
id: e-commerce-data-lake
tipo: proyecto
titulo: Data lake de e-commerce
resumen: De reportes a mano a una sola verdad
origen: pagina
---

# Data lake de e-commerce

## Qué es
Una empresa de e-commerce B2B tenía sus datos en tres sistemas y cada reporte contaba algo distinto. Lideré el proyecto que los juntó en un data lake que se carga solo. Fechas: 2025 – 2026.

## El reto
Una empresa de e-commerce B2B tenía sus datos en tres sistemas. Los reportes se armaban a mano y cada uno contaba algo distinto.

## Qué hice
- Lideré el proyecto.
- Conectamos la app, su base de datos y el CRM, el sistema donde se atiende a los clientes.
- Ordenamos los datos en tres capas: crudos, limpios y listos para analizar.
- Conservamos los tableros que el equipo ya usaba.

## Arquitectura, paso a paso
1. **Tres sistemas**
   - La app de ventas (App sin código): Sus columnas traían nombres en clave que cambiaban. Un diccionario los regresa a nombres legibles. Sigue: Pide página por página.
   - Su base de datos (MySQL): Donde viven pedidos y productos. Sigue: Copia lo que cambió.
   - Atención a clientes (CRM): Contactos, empresas y negocios. Sigue: Conector listo.
2. **Cada uno a su manera**
   - Pide página por página (AWS Lambda): Dos veces al día. Controla cuántas peticiones van a la vez, reintenta y avisa por correo. Sigue: Tal como llegó.
   - Copia lo que cambió (AWS DMS): Primero todo, y después solo los cambios. Sigue: Tal como llegó.
   - Conector listo (Amazon AppFlow): Una vez al día, lo que cambió en las últimas 24 horas. Sigue: Tal como llegó.
3. **Limpiar y unir**
   - Tal como llegó (Amazon S3): Se guarda el original, para poder procesarlo de nuevo. Sigue: Sin duplicados.
   - Sin duplicados (AWS Glue + Iceberg): Iceberg permite actualizar una fila y agregar columnas sin empezar de cero. Sigue: Un modelo de ventas.
4. **Una sola verdad**
   - Un modelo de ventas (Iceberg): Las tres fuentes cuentan lo mismo. Sigue: Consultas.
5. **Uso**
   - Consultas (Amazon Athena): Se paga por consulta. No hay servidor que cuidar. Sigue: Los tableros que ya conocían.
   - Los tableros que ya conocían (Metabase): El equipo no tuvo que aprender otra herramienta.

## En todo el sistema
- Cada cambio se instala solo (CodePipeline)
- Permisos sobre los datos (Lake Formation)
- Correo cuando una carga termina o falla

## Por qué está hecha así
Una herramienta por fuente en lugar de una para todo: cada sistema entrega sus datos de forma distinta.

## Qué se decidió y por qué
- **Una herramienta por fuente**: Una función pequeña para la app, una copia de cambios para la base y un conector para el CRM.
- **Pagar por consulta**: No hay un clúster que mantener prendido.
- **Separar a quien crea de quien instala**: Los permisos altos se usan una sola vez. Después, cada cambio entra con permisos acotados.

## Qué salió mal y cómo se resolvió
- **Columnas con nombres en clave**: Y cambiaban. Se hizo una utilidad que lee la estructura y les regresa su nombre legible.
- **Fallaba aun con los permisos correctos**: Faltaba el permiso en la segunda capa, la de los datos. No basta con tener uno.
- **Horarios corridos**: Por la zona horaria del programador. Ahora está escrita.

## Componentes
- **Amazon S3**: Guarda las tres capas de datos.
- **AWS Glue**: Carga y limpia los datos de forma automática.
- **Amazon Athena**: Consulta los datos sin montar un servidor.
- **Metabase**: Los tableros que el equipo ya conocía.

## Resultado
Una sola versión de la verdad, que se carga sola.

## Herramientas
Amazon S3 · AWS Glue · Athena · Metabase

## Ver también
- [[finops-dashboards-on-aws|Tableros de FinOps en AWS]]
- [[pharmacy-data-platform|Plataforma de datos para farmacias]]
- [[sales-data-warehouse|Data warehouse de ventas]]
- [[ask-your-dashboard|Pregúntale a tu tablero]]
- [[sales-counter-copilot|Copiloto del mostrador]]
