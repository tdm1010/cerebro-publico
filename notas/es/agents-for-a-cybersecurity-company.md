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

## Ficha
- **Mercado**: Ciberseguridad
- **Empresa**: Una empresa de seguridad administrada que cuida a muchos clientes
- **Tipo de trabajo**: Diseño y demostración, entregados
- **Mi papel**: Lideré el proyecto: arquitectura y acompañamiento al equipo del cliente
- **Tamaño**: Tres especialistas diseñados, uno funcionando en la demostración, sobre dos módulos de infraestructura
- **A quién le sirve**: Cualquier empresa que le da a sus clientes un puntaje que nadie sabe leer

## El reto
La misma alerta se explica de una forma a la dirección y de otra a un técnico, y ningún cliente puede ver algo de otro.

## Qué hice
- Lideré el proyecto: arquitectura y acompañamiento al equipo del cliente.
- Diseñamos tres especialistas: alertas, puntaje y cumplimiento. El de puntaje funcionó en la demostración.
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
El diseño, la demostración y el manual se entregaron y se aceptaron. En la demostración, con datos de ejemplo, el agente explicó qué significa el puntaje de riesgo y qué hacer primero.

## Números
- **1–100** el puntaje de riesgo que explica el agente
- **3 → 1** especialistas diseñados, y funcionando en la demostración
- **3** semanas en el plan original

## Lo que aprendí
Qué datos se pueden ver se decide antes de la IA, nunca lo decide la IA.

## Qué incluyó la entrega
| Parte | Estado al entregar | Detalle |
|---|---|---|
| Especialista en puntaje | Funcionando | Explicaba el puntaje con datos de ejemplo |
| Infraestructura como código | Entregada | Dos módulos, con su manual |
| Datos de los clientes | Simulados | Un servicio de prueba contestaba con ejemplos |
| Especialistas en alertas y cumplimiento | Diseñados | Se agregarían sobre la misma base |
| Búsqueda en las guías | Diseñada | Parte de la arquitectura |

## Un puntaje, dos lectores
| Qué necesitan | Dirección | Equipo técnico |
|---|---|---|
| La pregunta | ¿Qué tanto me debo preocupar? | ¿Qué arreglo primero? |
| La respuesta | Qué significa para el negocio | Qué hallazgos bajan el puntaje |
| La recomendación | Prioridades y por qué | Pasos, en orden |
| Los datos de fondo | Los mismos | Los mismos |

## Más a fondo
- **Todo empezó con un número**: Los clientes recibían un puntaje de riesgo del 1 al 100 y no sabían qué hacer con él. Un número sin explicación genera llamadas, no acciones. El primer especialista tenía un solo trabajo: decir qué significa el puntaje, qué hay detrás y qué conviene hacer primero.
- **El diseño se simplificó en el camino**: Al avanzar, se eligió un solo ambiente de nube compartido, con cada cliente separado en la aplicación y en la base de datos. Las herramientas que varios especialistas necesitaban, como búsqueda y reportes, pasaron a un bloque común. Así el agente principal no carga con todo.
- **Tres pasos para subirlo a la nube**: Primero, la base: un lugar para guardar el programa y sus permisos. Después, el programa se empaqueta y se sube. Solo al final se registra el agente. Un interruptor mantiene apagado ese último paso hasta que el paquete existe, porque registrar un agente sin programa falla.
- **Cómo agregar otro especialista**: El manual lo explica: copiar la carpeta del primero, cambiar sus herramientas y ajustes, escribir sus instrucciones y registrarlo con el coordinador. La infraestructura no cambia. Ese era el sentido de la entrega: que el equipo del cliente pudiera crecerlo sin llamarnos.
- **La respuesta aparece mientras se escribe**: La persona no espera frente a una pantalla vacía. El texto llega por partes y, cuando el agente va a consultar algo, lo avisa. Es un detalle pequeño, pero en una respuesta larga separa el esperar del pensar que se descompuso.
- **Los límites se escribieron primero**: El proyecto se planeó en tres semanas, así que los límites se escribieron antes de empezar: sin entrenar con datos en vivo, sin mover sistemas existentes y sin conectarse al sistema de ventas. Como los datos reales podían tardar, el plan permitía usar datos de ejemplo, acordados con el cliente. Así nada detenía el avance.

## Herramientas
Strands Agents · Amazon Bedrock AgentCore · Terraform · AWS Lambda

## Ver también
- [[encrypted-credit-scoring-api|API de scoring con datos cifrados]]
- [[multi-account-aws-landing-zone|Landing zone multicuenta en AWS]]
- [[data-governance-for-a-fintech|Gobierno de datos para una fintech]]
- [[complaints-agent-for-a-regulated-fintech|Agente de quejas para una fintech regulada]]
- [[investor-funnel-by-stages|Embudo de inversionistas por etapas]]
