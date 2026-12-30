---
id: encrypted-credit-scoring-api
tipo: proyecto
titulo: API de scoring con datos cifrados
resumen: La calificación está lista antes de que alguien la pida
origen: pagina
---

# API de scoring con datos cifrados

## Qué es
Los datos de crédito son delicados. Ayudé a construir el servicio que entrega cada calificación por una API privada: se calcula antes en Databricks y la API solo la consulta. Los datos se guardan cifrados. Lo hice en DataKnow.

## El reto
Los datos de crédito son delicados: hay que usarlos para calcular una calificación sin dejarlos expuestos.

## Qué hice
- Ayudé a construir el servicio que entrega las calificaciones, junto con el equipo.
- Calculamos las calificaciones antes, en Databricks, y las dejamos listas para consultar.
- Guardamos los datos cifrados.
- Entregamos cada calificación por una API REST privada, solo para sistemas dentro de la red.

## Arquitectura, paso a paso
1. **Antes de que pregunten**
   - Llegan datos nuevos (Amazon S3): El propio archivo arranca el proceso. Sigue: Calcula la calificación.
   - Calcula la calificación (Databricks): Para todos, por adelantado. Los datos base no cambian cada minuto. Sigue: Lo ordena por persona.
2. **Listo para consultar**
   - Lo ordena por persona (AWS Glue): Arma las llaves con las que se busca. Sigue: La encuentra al instante.
   - La encuentra al instante (DynamoDB): Siempre se busca por documento. La misma tabla sirve para más países y más calificaciones. Sigue: Busca y contesta.
3. **El servicio**
   - Busca y contesta (AWS Lambda): Da la calificación, o la razón de que no haya. Sigue: API privada, El cobro, aparte.
   - API privada (API Gateway): Solo se llega desde dentro de la red. Sigue: Las instituciones.
4. **Quién la usa**
   - Las instituciones: Una persona a la vez o un archivo con muchas.
   - El cobro, aparte (Asíncrono): Si el cobro tarda, la respuesta no se atora.

## En todo el sistema
- Llaves que cambian solas (AWS KMS)
- Un rol por función (IAM)
- Una alarma por función (CloudWatch)
- Calidad y seguridad revisadas en cada cambio (Jenkins)

## Por qué está hecha así
La calificación se calcula antes y la API solo la busca: es más rápido y más barato. Si el cálculo falla, la API sigue contestando con la última.

## Qué se decidió y por qué
- **Calcular antes, no al preguntar**: Los datos base no cambian cada minuto. Así, contestar es solo una lectura rápida.
- **Una API privada**: Solo la usan sistemas dentro de la red.
- **Decir por qué no hay calificación**: Si a alguien no se le puede calificar, la respuesta dice la razón en lugar de regresar vacía.

## Qué salió mal y cómo se resolvió
- **Llegar a los sistemas de la empresa desde la nube**: Tomó semanas de reglas de red en cada ambiente. Es lo que más se subestima.
- **Cobrar lo que no toca**: Una revisión automática podía generar un cobro. Ahora solo se factura si quien pregunta está dado de alta.

## Componentes
- **Amazon S3**: Recibe los archivos.
- **AWS KMS**: Guarda las llaves que cifran los datos.
- **AWS Glue + Databricks**: Preparan los datos y calculan la calificación.
- **AWS Lambda**: Consulta la calificación cuando alguien la pide. No la calcula.
- **Amazon DynamoDB**: Guarda lo que se tiene que consultar rápido.
- **Amazon API Gateway**: La puerta por la que cada cliente recibe la suya.

## Resultado
Cada cliente recibe la calificación de quien consulta, y los datos se guardan cifrados.

## Herramientas
AWS KMS · AWS Lambda · Amazon API Gateway · REST APIs

## Ver también
- [[multi-account-aws-landing-zone|Landing zone multicuenta en AWS]]
- [[data-governance-for-a-fintech|Gobierno de datos para una fintech]]
- [[agents-for-a-cybersecurity-company|Agentes para una empresa de ciberseguridad]]
- [[complaints-agent-for-a-regulated-fintech|Agente de quejas para una fintech regulada]]
- [[investor-funnel-by-stages|Embudo de inversionistas por etapas]]
