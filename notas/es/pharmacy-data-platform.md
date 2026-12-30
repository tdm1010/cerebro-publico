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
1. **Fuentes**
   - Copia del sistema de operación (RDS Snapshot Export): Se exporta desde un respaldo: sin tocar la base viva y sin usar su contraseña. Sigue: Cada lote, sin tocar.
   - Registro sanitario oficial (Archivo público): Dice qué contiene cada medicina y si pide receta. Sigue: Cada lote, sin tocar.
   - Sucursales (Amazon Location): Cada dirección se vuelve coordenadas para encontrar la más cercana. Sigue: Cada lote, sin tocar.
2. **Tal como llegó**
   - Cada lote, sin tocar (Amazon S3): Con su origen, fecha y huella. Todo se puede volver a procesar. Sigue: Bronze: con su historia.
3. **Limpieza**
   - Bronze: con su historia (Iceberg + Athena): Todos los lotes, y de dónde salió cada fila. Sigue: Silver: producto limpio.
   - Silver: producto limpio (dbt): Sustancia, marca y receta. Cuando dos fuentes no coinciden, gana la opción más segura. Sigue: Gold: solo lo que se sirve.
4. **Entrega**
   - Gold: solo lo que se sirve (Iceberg): Productos activos, sin precios ni existencias: lo que no hace falta no viaja. Sigue: Publica sin sustos, Los analistas.
   - Publica sin sustos (Python): Sube el lote nuevo y solo al final cambia el puntero. Si algo falla, se queda el anterior. Sigue: El agente de IA.
5. **Uso**
   - El agente de IA (WhatsApp): Comprueba la huella y se actualiza solo en menos de una hora.
   - Los analistas (Amazon Athena): Con un tope de cuánto puede leer cada consulta.

## En todo el sistema
- Todo como código (Terraform)
- Cifrado con llave propia (AWS KMS)
- Registro de quién leyó qué (CloudTrail)

## Por qué está hecha así
Empezamos por el dato que alguien necesitaba ya. El catálogo sirvió desde el primer día, y las respuestas sin respaldo del agente bajaron de cerca de 20 % a 11 %.

## Qué se decidió y por qué
- **Exportar un respaldo en lugar de conectarse**: No se abrió red ni se usó contraseña. Y deja una copia.
- **Pagar por consulta, no por un clúster**: Estimamos los datos de los próximos años y eran medianos: no justificaban algo siempre prendido.
- **Solo el catálogo al inicio**: Ventas, clientes y recetas traen obligaciones legales. Lo que nadie necesita todavía no se copia.

## Qué salió mal y cómo se resolvió
- **La exportación fallaba y todo parecía bien**: Se agregó una comprobación: si no termina completa, el despliegue falla.
- **El registro se contradecía**: Una misma sustancia salía con receta y sin receta. Gana la mayoría y, si hay empate, se pide receta.
- **La misma marca, escrita de varias formas**: Se usa la forma más registrada.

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
- [[sales-data-warehouse|Data warehouse de ventas]]
- [[ask-your-dashboard|Pregúntale a tu tablero]]
- [[sales-counter-copilot|Copiloto del mostrador]]
