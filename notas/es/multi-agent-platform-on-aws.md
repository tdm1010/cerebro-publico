---
id: multi-agent-platform-on-aws
tipo: proyecto
titulo: Plataforma multiagente en AWS
resumen: Especialistas que trabajan en equipo
origen: pagina
---

# Plataforma multiagente en AWS

## Qué es
Una empresa de software todavía no tenía agentes de IA. Diseñé la plataforma desde cero: un agente principal habla con el usuario y le pasa cada tarea a un especialista. La IA interpreta, el código hace las cuentas y una persona aprueba. Está en producción. Fechas: 2026.

## El reto
Una empresa de software quería que la IA ayudara a profesionales con trabajo detallado de documentos y números. Todavía no tenía agentes de IA.

## Qué hice
- Diseñé la plataforma desde cero, como arquitecto líder y desarrollador principal.
- Repartí el trabajo: un agente principal habla con el usuario y cada especialista hace un tipo de tarea.
- Saqué las cuentas del modelo y las escribí en código.
- Agregué pruebas que frenan un cambio si rompe algo que ya funcionaba.

## Arquitectura, paso a paso
1. **Quién pide**
   - Una persona pide el trabajo: Lo explica con sus palabras, en una conversación. Sigue: El agente principal reparte.
2. **Coordinación**
   - El agente principal reparte (Amazon Bedrock): Entiende qué se necesita, lo parte en tareas y le da cada una al especialista correcto. Sigue: Nada se pierde.
3. **Filas**
   - Nada se pierde: Cada tarea espera en una fila hasta terminarse. Si algo falla, ahí se queda y se vuelve a intentar. Sigue: La IA interpreta, El código hace las cuentas.
4. **Especialistas**
   - La IA interpreta (Amazon Bedrock): Lee, clasifica y redacta. Nunca hace las cuentas. Sigue: Una persona aprueba, El código hace las cuentas.
   - El código hace las cuentas (Python): La misma entrada siempre da el mismo resultado, y se puede explicar. Sigue: Una persona aprueba.
5. **La decisión**
   - Una persona aprueba: Nada avanza sin que alguien lo revise.

## En todo el sistema
- Más agentes cuando hay más trabajo (Kubernetes)
- Pruebas que frenan un cambio si rompe algo
- Todo como código (Terraform)

## Por qué está hecha así
La IA es buena para leer y mala para las cuentas. Por eso ella interpreta, el código calcula y una persona tiene la última palabra.

## Componentes
- **Amazon Bedrock**: Los modelos de IA que leen, interpretan y escriben.
- **Agente principal**: Entiende lo que se pide y reparte las tareas.
- **Agentes especialistas**: Cada uno hace un solo tipo de trabajo.
- **Filas de trabajo**: Guardan cada tarea hasta que se termina.
- **Cálculo en código**: Hace las cuentas, siempre de la misma forma.
- **Kubernetes**: Corre los agentes y agrega más cuando hay más trabajo.

## Resultado
Está en producción. Si algo falla, la tarea espera en la fila y no se pierde.

## Lo que aprendí
Protege lo que ya funciona antes de agregar algo nuevo.

## Herramientas
Amazon Bedrock · Kubernetes

## Ver también
- [[lakehouse-analyst-agent|Agente Lakehouse Analyst]]
- [[pipeline-observability-agent|Agente de observabilidad de pipelines]]
- [[app-testing-agent|Agente que prueba una app]]
- [[daily-cloud-cost-agent|Agente de costos diarios de la nube]]
- [[agent-for-soil-diagnosis|Agente para diagnóstico de suelos]]
- [[lost-order-alerts|Avisos de pedidos perdidos]]
- [[proposal-factory-with-ai-agents|Fábrica de propuestas con agentes]]
- [[homeowners-assembly-assistant|Asistente para asambleas de vecinos]]
