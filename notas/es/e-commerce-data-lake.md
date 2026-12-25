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
1. Tres sistemas: La app; Su base de datos; El CRM
2. Se cargan solos (AWS Glue)
3. Tres capas: Crudo; Limpio; Listo
4. Un solo lugar para consultar (Athena)
5. Los tableros que ya usaban (Metabase)

## Por qué está hecha así
El equipo se quedó con sus tableros. Lo que cambió fue lo de abajo: una sola versión de la verdad.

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
