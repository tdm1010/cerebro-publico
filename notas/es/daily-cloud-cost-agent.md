---
id: daily-cloud-cost-agent
tipo: proyecto
titulo: Agente de costos diarios de la nube
resumen: El gasto llega por correo cada día
claves: daily, cost, agent, costos, diarios, gasto, spending, email, correo, report, reporte, openclaw, bot, aws, bill, factura
origen: pagina
---

# Agente de costos diarios de la nube

## Qué es
La factura de la nube llega tarde y no dice quién gastó. Construí un agente que cada día manda el gasto por cuenta, por proyecto y por modelo de IA, y contesta preguntas en el chat. Lo uso a diario. Fechas: 2026.

## El reto
Un cargo de red aparecía cada día y nadie sabía quién lo había creado. Hacía falta un aviso diario, sin abrir la consola.

## Qué hice
- Hice el reporte, los permisos y la operación, sobre una plataforma de agentes de código abierto.
- Dejé las cuentas en código: el modelo solo puede correr el script.
- Hice que compare cada día con el anterior y con la semana, y que estime el cierre del mes.
- Le di acceso de solo lectura.

## Arquitectura, paso a paso
1. **Cada día**
   - Arranca solo (6 p. m.): Recuerda el último día que mandó, para no repetirlo. Sigue: Solo corre una tarea.
2. **Agente**
   - Solo corre una tarea (OpenClaw + Docker): El modelo solo puede correr el script. No tiene permiso de calcular ni de escribir cifras. Sigue: El código hace las cuentas.
3. **Los números**
   - El código hace las cuentas (Node.js): Compara el día con el anterior y con la semana, y estima el cierre del mes. Sigue: El gasto oficial, Correo, Chat.
   - El gasto oficial (Cost Explorer): Por cuenta, servicio, proyecto y modelo de IA. Con acceso de solo lectura.
4. **El aviso**
   - Correo (Amazon SES): El reporte completo, cuenta por cuenta.
   - Chat (Google Chat): El resumen, y ahí mismo se le puede preguntar.

## En todo el sistema
- Puede leer, nunca cambiar (IAM)
- Avisa si falla

## Por qué está hecha así
Un correo diario cuesta menos que un tablero. En el laboratorio, el tablero llegó a costar más que la cuenta que vigilaba.

## Qué se decidió y por qué
- **Reportar el día de hace dos**: AWS tarda de 24 a 48 horas en asentar el gasto. El de ayer saldría incompleto.
- **Un correo y no un tablero**: El tablero costaba más que la cuenta que vigilaba.
- **Avisar solo si de verdad importa**: Tiene que subir mucho contra el promedio y además pasar de un dólar. Si no, todo es ruido.

## Qué salió mal y cómo se resolvió
- **Retiraron el modelo de IA**: Y ese día no hubo reporte. Quedó escrito cómo cambiarlo y probarlo en minutos.
- **Las cuentas nuevas no aparecían**: Sin gasto, no salían en la factura. Ahora la lista viene de la organización.

## Resultado
Funciona todos los días. El primer cargo que sacó a la luz llevó a limpiar recursos que ya nadie usaba.

## Lo que aprendí
Si una tarea siempre es igual, basta un script. La IA aporta cuando alguien pregunta.

## Herramientas
OpenClaw · Docker · Node.js · AWS Cost Explorer · Amazon SES

## Ver también
- [[multi-agent-platform-on-aws|Plataforma multiagente en AWS]]
- [[lakehouse-analyst-agent|Agente Lakehouse Analyst]]
- [[pipeline-observability-agent|Agente de observabilidad de pipelines]]
- [[app-testing-agent|Agente que prueba una app]]
- [[agent-for-soil-diagnosis|Agente para diagnóstico de suelos]]
- [[lost-order-alerts|Avisos de pedidos perdidos]]
- [[proposal-factory-with-ai-agents|Fábrica de propuestas con agentes]]
- [[homeowners-assembly-assistant|Asistente para asambleas de vecinos]]
