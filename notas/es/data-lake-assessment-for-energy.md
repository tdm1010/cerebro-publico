---
id: data-lake-assessment-for-energy
tipo: proyecto
titulo: Assessment de data lake para energía
resumen: ¿El diseño es correcto antes de invertir más?
origen: pagina
---

# Assessment de data lake para energía

## Qué es
Una empresa de energía quería saber si el diseño de su data lake era correcto antes de invertir más. Entregué el diseño recomendado, una calculadora de costos y un plan de 22 semanas. Fechas: 2026.

## El reto
Una empresa de energía quería saber si el diseño de su data lake era correcto antes de invertir más.

## Qué hice
- Revisé 14 áreas en 2 semanas, como arquitecto líder: cómo entran los datos, cómo se procesan, quién los ve, cómo se vigilan y cuánto cuestan.
- Recomendé guardar todo el historial en la capa limpia, porque las auditorías lo usan.
- Recomendé una sola herramienta para transformar los datos, en vez de tres.
- Calculé el costo de 3 escenarios, según cuánto crezcan los datos.
- Convertí las recomendaciones en un plan de 22 semanas, en el orden que conviene.

## Arquitectura, paso a paso
1. **Fuentes**
   - Sistemas con API (EventBridge + Lambda): Un horario despierta una función pequeña que pide lo nuevo. Sigue: Tal como llegó.
   - Base operativa (AWS DMS): Lee el registro de cambios y no las tablas, así no frena la operación. Sigue: Tal como llegó.
   - Apps con conector (Amazon AppFlow): Para CRM y documentos: menos código que mantener. Sigue: Tal como llegó.
2. **Llegada y bronze**
   - Tal como llegó (Amazon S3): El original no se toca. A los 30 días pasa a un almacén más barato. Sigue: Con estructura.
   - Con estructura (Apache Iceberg): Permite escribir a la vez y ver cómo estaban los datos en cualquier fecha. Sigue: Limpios y con historia.
3. **Silver**
   - Limpios y con historia (dbt + Fargate): Un modelo por dominio, con pruebas de calidad e historia lista para una auditoría. Sigue: Listos para cada proyecto.
4. **Gold**
   - Listos para cada proyecto (Modelo en estrella): Tablas pensadas para las preguntas de cada área. Sigue: Consultas.
5. **Uso**
   - Consultas (Amazon Athena): Con pocos usuarios, pagar por consulta cuesta menos que un almacén siempre prendido. Sigue: Tableros.
   - Tableros (Power BI): Se conectan a las mismas tablas que usan todos.

## En todo el sistema
- Orden y reintentos (Step Functions)
- Permisos por sensibilidad (Lake Formation)
- Aviso si un dato no llega (DynamoDB + SNS)
- Una llave por capa (AWS KMS)

## Por qué está hecha así
La opción más barata no siempre gana: también cuenta lo que cuesta mantenerla. Cada decisión quedó escrita con lo que se descartó y por qué.

## Qué se decidió y por qué
- **La historia, en la capa limpia**: A un auditor le sirve el dato entendible y con todos sus cambios, no el archivo crudo.
- **Pagar por consulta en lugar de un almacén**: Había pocos usuarios. La otra opción quedó abierta para cuando crezcan.
- **La que cuesta menos mantener**: Para los documentos recomendé primero la opción más barata. Quedó el conector, porque pide menos cuidado.

## Qué salió mal y cómo se resolvió
- **No había volúmenes**: En lugar de inventarlos, dejé tres escenarios que se pueden editar.
- **El plan no cabía**: En 20 semanas el equipo pasaba de 100 % de su capacidad. Al cruzar el plan con el documento, quedó en 22.
- **Dos documentos se contradecían**: Entregué un anexo con cada diferencia y el cambio que pedía.

## Componentes
- **AWS DMS**: Copia los cambios de las bases de origen.
- **Amazon S3 + Apache Iceberg**: Guardan los datos en capas, con su historial.
- **dbt**: La única herramienta que transforma los datos.
- **AWS Step Functions**: Ordena los pasos y reintenta los que fallan.
- **AWS Lake Formation**: Decide quién ve cada tabla y columna.
- **Calculadora de costos**: Compara 3 escenarios antes de gastar.

## Resultado
En 2 semanas la empresa tuvo el diseño, su costo y un plan de 22 semanas para decidir.

## Números
- **14** áreas revisadas
- **2** semanas
- **3** escenarios de costo

## Lo que aprendí
Cuando cada decisión cita su fuente, los huecos salen a la luz.

## Más a fondo
- **El historial**: se guarda en la capa limpia y no solo en la cruda, porque a los auditores les sirve un dato ya entendible y con todos sus cambios.
- **Una herramienta en vez de tres**: cada motor de transformación pide su propio conocimiento, sus pruebas y su forma de fallar. Con dbt, las reglas viven en un solo lugar.
- **Cómo trabajé**: una bitácora donde cada decisión cita de dónde sale.
- **Qué haría distinto**: cruzar todos los documentos entre sí antes de entregar, y revisar la carga del equipo antes de comprometer semanas.

## Herramientas
AWS · Apache Iceberg · dbt · AWS Lake Formation

## Ver también
- [[data-architecture-for-biopharma|Arquitectura de datos para biofarma]]
- [[ml-platform-for-virus-images|Plataforma de ML para imágenes de virus]]
- [[point-of-sale-that-works-offline|Punto de venta que funciona sin internet]]
- [[orderly-platform-shutdown|Cierre ordenado de una plataforma]]
- [[stock-referee|Árbitro del inventario]]
- [[every-channel-one-case|Todos los canales, un solo expediente]]
