---
id: agents-for-a-cybersecurity-company
tipo: proyecto
titulo: Agentes para una empresa de ciberseguridad
resumen: Muchos clientes, sin mezclar sus datos
claves: cybersecurity, ciberseguridad, security, alerts, alertas, compliance, cumplimiento, tenant, multicliente, isolation, score, puntaje
origen: pagina
---

# Agentes para una empresa de ciberseguridad

## Qué es
Una empresa de ciberseguridad quería explicar alertas, puntajes y cumplimiento a muchos clientes, sin mezclar sus datos. Lideré el diseño, una demostración con datos de ejemplo y la entrega a su equipo. Fechas: 2025.

## El reto
La misma alerta se explica de una forma a la dirección y de otra a un técnico, y ningún cliente puede ver algo de otro.

## Qué hice
- Lideré el proyecto: arquitectura y acompañamiento al equipo del cliente.
- Separamos el trabajo entre especialistas: alertas, puntaje y cumplimiento.
- Pusimos los permisos y el tono como ajustes, fuera del prompt.
- Dejamos módulos de infraestructura reutilizables, para que siguieran por su cuenta.

## Arquitectura, paso a paso
1. **Quién pregunta**
   - Cada empresa cliente: Pregunta por sus alertas, su puntaje o su cumplimiento. Sigue: De qué empresa es.
2. **Antes de la IA**
   - De qué empresa es (AWS Lambda): Se decide aquí, en código. El modelo no elige qué datos abre. Sigue: Cómo hablarle.
   - Cómo hablarle (Idioma y nivel): Dirección y técnicos necesitan respuestas distintas. Es un ajuste, no un texto en el prompt. Sigue: Alertas, Puntaje, Cumplimiento.
3. **Un especialista**
   - Alertas (Strands): Explica qué pasó y qué tan grave es. Sigue: Solo los datos de esa empresa.
   - Puntaje (Strands): Explica por qué subió o bajó. Sigue: Solo los datos de esa empresa.
   - Cumplimiento (Strands): Explica qué falta. Sigue: Las guías.
4. **Lo que consulta**
   - Solo los datos de esa empresa (Separados por cliente): Llegan ya filtrados.
   - Las guías (RAG): Para explicar con la fuente correcta.

## En todo el sistema
- Corre sin servidores propios (Bedrock AgentCore)
- Módulos reutilizables, para que su equipo siguiera (Terraform)

## Por qué está hecha así
Con muchos clientes en el mismo sistema, el error grave es mezclarlos. Por eso la identidad se resuelve antes de la IA.

## Qué se decidió y por qué
- **Especialistas en lugar de uno que hace todo**: Cada uno se prueba y se mejora por separado.
- **Permisos y tono, fuera del prompt**: Se cambian sin tocar al agente.

## Resultado
El diseño, la demostración y el manual se entregaron y se aceptaron. La demostración usó datos de ejemplo: no es un sistema en producción.

## Lo que aprendí
Qué datos se pueden ver se decide antes de la IA, nunca lo decide la IA.

## Herramientas
Strands Agents · Amazon Bedrock AgentCore · Terraform · AWS Lambda

## Ver también
- [[encrypted-credit-scoring-api|API de scoring con datos cifrados]]
- [[multi-account-aws-landing-zone|Landing zone multicuenta en AWS]]
- [[data-governance-for-a-fintech|Gobierno de datos para una fintech]]
- [[complaints-agent-for-a-regulated-fintech|Agente de quejas para una fintech regulada]]
- [[investor-funnel-by-stages|Embudo de inversionistas por etapas]]
