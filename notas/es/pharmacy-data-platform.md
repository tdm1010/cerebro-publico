---
id: pharmacy-data-platform
tipo: proyecto
titulo: Plataforma de datos para farmacias
resumen: El catálogo que consulta un agente de IA
origen: pagina
---

# Plataforma de datos para farmacias

## Qué es
Una cadena de farmacias tenía sus productos escritos como etiquetas cortas. Construí la plataforma que los limpia, los cruza con el registro sanitario oficial y publica el catálogo que consulta su agente de IA. Fechas: 2026.

## El reto
Los productos eran etiquetas cortas, como las de un ticket. No decían claro la sustancia, la marca ni si piden receta, y un agente de IA no puede adivinar eso.

## Qué hice
- Guardo cada archivo original sin tocarlo, con un registro de dónde salió.
- Construí tres capas con dbt: crudo, limpio y listo para usar. Cada fila dice de qué archivo y de qué corrida viene.
- Crucé los productos con el registro sanitario oficial para saber la sustancia, la marca y si piden receta. Ante la duda, dice que con receta.
- Escribí una prueba que falla si entre el archivo original y la primera capa falta una sola fila.
- Publico el catálogo por versiones: el agente solo pasa a uno nuevo cuando está completo.
- Sumé el directorio de sucursales, con la ubicación de cada una en el mapa.

## Arquitectura, paso a paso
1. Dos fuentes: Los productos de la farmacia; El registro sanitario oficial
2. El original, sin tocar (Amazon S3)
3. Tres capas: Crudo; Limpio y cruzado; Listo
4. Pruebas antes de publicar (dbt · Athena)
5. El catálogo que consulta el agente (WhatsApp)

## Por qué está hecha así
El agente lee una copia ya revisada de los productos, y solo cuando está completa. El sistema de la farmacia no se toca.

## Componentes
- **Amazon S3**: Guarda los archivos originales y todas las capas.
- **Registro sanitario oficial**: Fuente pública para saber qué es cada medicamento.
- **dbt**: Transforma los datos capa por capa y corre las pruebas.
- **Amazon Athena**: Hace las consultas sin un servidor siempre encendido.
- **Apache Iceberg**: Formato de tabla que guarda las versiones anteriores.
- **AWS Glue Data Catalog**: Dice qué tablas hay y qué contiene cada una.
- **Terraform**: La infraestructura, escrita en código.

## Resultado
Quedaron más de 21,000 productos listos para consultar, y el agente de WhatsApp los usó en su piloto interno.

## Números
- **21,000+** productos listos para consultar
- **~15,000** registros sanitarios oficiales cruzados

## Herramientas
Amazon S3 · AWS Glue · Amazon Athena · dbt · Apache Iceberg · Terraform

## Ver también
- [[finops-dashboards-on-aws|Tableros de FinOps en AWS]]
- [[e-commerce-data-lake|Data lake de e-commerce]]
