---
id: pipeline-observability-agent
tipo: proyecto
titulo: Agente de observabilidad de pipelines
resumen: De unas 2 horas a minutos
origen: pagina
---

# Agente de observabilidad de pipelines

## Qué es
Cuando un proceso de datos fallaba, saber por qué tomaba unas 2 horas. Lideré una prueba de concepto de un agente de IA que explica la causa y recomienda el arreglo en minutos. Lo hice en EY.

## El reto
Cuando un proceso de datos fallaba, alguien tenía que revisar sus registros para saber por qué. Tomaba unas 2 horas.

## Qué hice
- Lideré la prueba de concepto.
- Le dimos al agente los registros que cada proceso deja al correr.
- Le pedimos dos cosas: la causa, explicada, y el arreglo recomendado.

## Arquitectura, paso a paso
1. **Lo que pasa**
   - Un proceso de datos falla: Antes, una persona leía los registros para saber por qué. Tomaba unas 2 horas. Sigue: Lo que dejó cada corrida.
2. **Las pistas**
   - Lo que dejó cada corrida (Registros): Qué hizo y dónde se detuvo. Sigue: Busca la causa.
3. **El agente**
   - Busca la causa (Amazon Bedrock): Lee las pistas y razona qué causó la falla. Sigue: La causa, explicada, El arreglo recomendado.
4. **Lo que entrega**
   - La causa, explicada: En palabras sencillas, sin tener que ser experto en ese proceso. Sigue: Una persona decide.
   - El arreglo recomendado: Qué cambiaría para que vuelva a correr. Sigue: Una persona decide.
5. **La decisión**
   - Una persona decide: El agente no toca nada por su cuenta.

## Por qué está hecha así
El agente explica y recomienda, pero una persona decide.

## Componentes
- **Registros del proceso**: Qué hizo cada corrida y dónde se detuvo.
- **Amazon Bedrock**: El modelo de IA que lee los registros y razona la causa.
- **Diagnóstico**: La causa y el arreglo recomendado, en palabras sencillas.
- **Una persona**: Lee la recomendación y decide.

## Resultado
En la prueba de concepto, un diagnóstico pasó de unas 2 horas a minutos.

## Herramientas
Amazon Bedrock

## Ver también
- [[multi-agent-platform-on-aws|Plataforma multiagente en AWS]]
- [[lakehouse-analyst-agent|Agente Lakehouse Analyst]]
- [[app-testing-agent|Agente que prueba una app]]
- [[daily-cloud-cost-agent|Agente de costos diarios de la nube]]
- [[agent-for-soil-diagnosis|Agente para diagnóstico de suelos]]
- [[lost-order-alerts|Avisos de pedidos perdidos]]
