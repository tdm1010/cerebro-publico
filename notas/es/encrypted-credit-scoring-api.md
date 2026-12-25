---
id: encrypted-credit-scoring-api
tipo: proyecto
titulo: API de scoring con datos cifrados
resumen: Datos de crédito cifrados desde que llegan
origen: pagina
---

# API de scoring con datos cifrados

## Qué es
Los datos de crédito son delicados. Ayudé a construir los servicios que los reciben comprimidos y cifrados, calculan la calificación y se la entregan a cada cliente. Lo hice en DataKnow.

## El reto
Los datos de crédito son delicados: hay que usarlos para calcular una calificación sin dejarlos expuestos.

## Qué hice
- Ayudé a construir los servicios que reciben los datos, calculan la calificación y la entregan.
- Recibimos los datos comprimidos y cifrados, así nadie puede leerlos sin la llave.
- Unimos la preparación de los datos y el modelo en el mismo flujo.
- Entregamos cada calificación por una API REST, una puerta que solo se abre con permiso.

## Arquitectura, paso a paso
1. Los datos llegan comprimidos y cifrados (S3 + KMS)
2. Se preparan (AWS Glue)
3. Se calcula la calificación (AWS Lambda)
4. Una sola puerta, solo con permiso (API Gateway)
5. Cada cliente recibe la suya

## Por qué está hecha así
Los datos de crédito son delicados, por eso llegan y se guardan cifrados.

## Componentes
- **Amazon S3**: Recibe los archivos.
- **AWS KMS**: Guarda las llaves que cifran los datos.
- **AWS Glue + Databricks**: Preparan los datos para el modelo.
- **AWS Lambda**: Corre cada paso, sin servidores que cuidar.
- **Amazon DynamoDB**: Guarda lo que se tiene que consultar rápido.
- **Amazon API Gateway**: La puerta por la que cada cliente recibe la suya.

## Resultado
Cada cliente recibe su calificación, y los datos llegan y se guardan cifrados.

## Herramientas
AWS KMS · AWS Lambda · Amazon API Gateway · REST APIs

## Ver también
- [[multi-account-aws-landing-zone|Landing zone multicuenta en AWS]]
- [[data-governance-for-a-fintech|Gobierno de datos para una fintech]]
