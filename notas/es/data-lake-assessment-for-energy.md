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

## Ficha
- **Mercado**: Energía
- **Empresa**: Una empresa de energía con un data lake en construcción
- **Hasta dónde llegó**: Evaluación entregada; construirlo no era parte del trabajo
- **Mi papel**: Fui el arquitecto líder de la evaluación
- **Tamaño**: Unas 17 fuentes de datos, 11 áreas de negocio y 14 temas técnicos en 2 semanas
- **A quién le sirve**: Cualquier empresa que está por invertir en una plataforma de datos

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
- **~17** fuentes de datos, en 5 grupos
- **11** áreas de negocio con datos propios
- **68** tareas en el plan
- **7** diagramas entregados

## Lo que aprendí
Cuando cada decisión cita su fuente, los huecos salen a la luz.

## 22 semanas en cuatro partes
| Parte | Semanas | Termina cuando |
|---|---|---|
| Arreglar lo indispensable | 1 a 4 | Hay reglas al día y un dueño por área |
| Las primeras 4 fuentes | 3 a 13 | Recorren todo el camino, con pruebas |
| Las otras 12 fuentes | 10 a 22 | Las 11 áreas tienen sus tablas |
| Mejoras en paralelo | 10 a 22 | Quedan ajustados almacén, permisos y vigilancia |

## No todos deben ver todo
| Nivel | Ejemplos | Quién debería verlo |
|---|---|---|
| Restringido | Sueldos, direcciones y teléfonos | Solo el área dueña |
| Alto | Rentabilidad y costos detallados | El área dueña y a quien autorice |
| Medio | Totales de ventas | Áreas que los necesitan para analizar |
| Bajo | Datos públicos del sector | Cualquiera con acceso al lago |

## Más a fondo
- **El historial**: se guarda en la capa limpia y no solo en la cruda, porque a los auditores les sirve un dato ya entendible y con todos sus cambios.
- **Una herramienta en vez de tres**: cada motor de transformación pide su propio conocimiento, sus pruebas y su forma de fallar. Con dbt, las reglas viven en un solo lugar.
- **Cómo trabajé**: una bitácora donde cada decisión cita de dónde sale.
- **Qué haría distinto**: cruzar todos los documentos entre sí antes de entregar, y revisar la carga del equipo antes de comprometer semanas.
- **Cómo se cerraron 14 temas en 3 sesiones**: Cada sesión llevaba sus preguntas escritas y terminaba con una lista: cerrado, parcial o pendiente. Después de la tercera había 10 temas cerrados y 4 parciales. Los parciales no se escondieron: entraron al documento como recomendación, diciendo qué dato faltaba para decidir.
- **Las fuentes, por su forma de entregar**: Diseñar unas 17 conexiones por separado no tenía fin. Las agrupamos por cómo entregan los datos: conector listo, API, servidor de archivos, base de datos y páginas públicas. Quedan cinco diseños y no diecisiete, y una fuente nueva casi siempre cabe en alguno.
- **La herramienta con mala fama**: El equipo ya había intentado copiar los cambios de su base y lo quitó porque la hacía lenta. Al platicarlo, apuntaba a la configuración y no a la herramienta. En lugar de descartarla, el plan empieza por preparar la base y probar la copia con una tabla.
- **Dos formas de correr lo mismo**: Las cargas diarias son cortas y frecuentes; la primera es larga y ocurre una vez. El servicio que ordena los pasos cobra distinto en cada caso. Recomendé el modo rápido para las diarias y el largo para la primera, y la calculadora compara tres combinaciones.
- **La persona dueña del dato**: Para las 11 áreas recomendé un dueño del negocio, no de tecnología. Esa persona define qué significa cada cifra y quién la puede ver. El equipo de datos cuida que se cumpla. Sin ese nombre, los permisos los termina decidiendo quien instala las tablas.
- **Contar el trabajo antes de prometer**: El plan tiene 68 tareas para tres personas. En 20 semanas habrían necesitado 110 por ciento de su tiempo; en 22 baja a 102. Sigue justo y el documento lo dice. Si el equipo es más chico o se comparte con otros proyectos, las semanas crecen.
- **Lo que no alcancé a ver**: La revisión se hizo con lo que el equipo declaró en las sesiones y en sus documentos; no inspeccioné el sistema en vivo. Por eso el documento separa lo confirmado de lo supuesto. Es un diseño para decidir, no una certificación de lo instalado.

## Herramientas
AWS · Apache Iceberg · dbt · AWS Lake Formation

## Ver también
- [[data-architecture-for-biopharma|Arquitectura de datos para biofarma]]
- [[ml-platform-for-virus-images|Plataforma de ML para imágenes de virus]]
- [[point-of-sale-that-works-offline|Punto de venta que funciona sin internet]]
- [[orderly-platform-shutdown|Cierre ordenado de una plataforma]]
- [[stock-referee|Árbitro del inventario]]
- [[every-channel-one-case|Todos los canales, un solo expediente]]
