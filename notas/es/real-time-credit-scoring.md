---
id: real-time-credit-scoring
tipo: proyecto
titulo: Scoring de crédito en tiempo real
resumen: Para quien no tiene historial
origen: pagina
---

# Scoring de crédito en tiempo real

## Qué es
A quien no tiene historial de crédito es difícil evaluarlo. Construimos una calificación de crédito que se calcula en tiempo real con datos del teléfono celular. Lo hice en DataKnow.

## El reto
A quien no tiene historial de crédito es difícil evaluarlo para un préstamo, porque no hay nada que consultar en el buró.

## Qué hice
- Construimos una calificación de crédito que usa solo datos del celular y de telecomunicaciones.
- Hicimos que los datos lleguen, se preparen y entren al modelo en tiempo real.
- Conectamos el modelo para que califique a cada persona conforme llegan sus datos.
- Agregamos una cola para las solicitudes y monitoreo de todo el flujo.

## Arquitectura, paso a paso
1. Datos del celular
2. Una entrada con datos cifrados (API Gateway + KMS)
3. Llegan en tiempo real (Amazon Kinesis)
4. Se preparan (Lambda + Glue)
5. Un modelo los califica (Amazon SageMaker)
6. Una calificación de crédito

## Por qué está hecha así
Todo corre conforme llegan los datos, por eso la calificación sale en tiempo real.

## Componentes
- **Amazon API Gateway + AWS KMS**: La entrada de cada solicitud, con los datos cifrados.
- **Amazon Kinesis**: Recibe los datos en el momento en que se mandan.
- **AWS Lambda + AWS Glue**: Preparan los datos para el modelo.
- **Amazon SageMaker**: Corre el modelo que calcula la calificación.
- **Amazon SQS**: Guarda cada solicitud en la fila hasta que se atiende.
- **Amazon DynamoDB**: Guarda lo que se tiene que consultar rápido.
- **Amazon CloudWatch**: Vigila que todo siga corriendo.

## Resultado
Una calificación en tiempo real para personas sin historial de crédito.

## Herramientas
Amazon Kinesis · AWS Lambda · Amazon SageMaker · AWS Glue

## Ver también
- [[llm-evaluation-for-voice-ai|Evaluación de LLM para IA de voz]]
- [[electricity-market-forecasting|Pronósticos para el mercado eléctrico]]
