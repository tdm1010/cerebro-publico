---
id: app-testing-agent
tipo: proyecto
titulo: Agente que prueba una app
resumen: Usa la app como lo haría una persona
claves: test, testing, tester, qa, probar, pruebas, prueba, navegador, browser, payments, pagos, app, automatic, automatico, criterios, criteria, screenshots
origen: pagina
---

# Agente que prueba una app

## Qué es
Una fintech de pagos probaba a mano cada cambio de su app. Lideré una prueba de concepto de un agente que lee qué debe funcionar, usa la app en un navegador de verdad y deja evidencia de cada paso. Fechas: 2026.

## El reto
Antes de publicar un cambio, alguien revisaba la app criterio por criterio, a mano, y había que repetirlo cada vez.

## Qué hice
- Lideré el proyecto. El código lo escribió un desarrollador del equipo.
- Le dimos al agente un formato fijo: qué se prueba, cuándo pasa y cómo llegar ahí.
- Separamos platicar de probar, para que no abra el navegador sin motivo.
- Hicimos que guarde capturas y un registro de cada paso.

## Arquitectura, paso a paso
1. **Qué debe funcionar**
   - Los criterios de aceptación (Un formato fijo): Con un formato fijo, la prueba se puede repetir igual. Sigue: Los convierte en escenarios.
2. **Agente**
   - Los convierte en escenarios (Strands): Prioridad, condiciones previas, pasos y cuándo se considera bloqueado. Sigue: Razona cada paso.
   - Razona cada paso (Claude + Bedrock): Decide qué hacer en la pantalla que está viendo. Sigue: Un navegador de verdad.
3. **Usa la app**
   - Un navegador de verdad (Nova Act + Playwright): Toca y escribe como una persona. Un solo intento de entrada, para no bloquear cuentas. Sigue: Guarda cada paso.
4. **Evidencia**
   - Guarda cada paso (Capturas y registro): Si alguien duda del resultado, puede ver qué pasó. Sigue: Cuatro resultados posibles.
   - Cuatro resultados posibles (Reporte): Aprobado, fallido, bloqueado o no ejecutado. Bloqueado no es lo mismo que fallido.

## En todo el sistema
- Nunca muestra ni inventa contraseñas
- Permisos mínimos (IAM)

## Por qué está hecha así
Un agente puede decir «aprobado» por error. Por eso no solo da un resultado: también deja la evidencia.

## Qué se decidió y por qué
- **Un formato fijo en lugar de texto libre**: La misma prueba se puede repetir mañana y comparar.
- **Un solo intento de entrada**: Para no bloquear una cuenta real por insistir.
- **Un ajuste a la vez**: Si se cambian dos juntas, no se sabe cuál ayudó.

## Resultado
La prueba de concepto se entregó y se aceptó. Corre en la computadora de quien prueba. No medimos qué tanto aprueba por error, así que la última palabra la sigue teniendo una persona.

## Lo que aprendí
«Bloqueado» no es lo mismo que «fallido». Confundirlos culpa a la app de algo que no hizo.

## Herramientas
Strands Agents · Amazon Bedrock · Amazon Nova Act · Playwright

## Ver también
- [[multi-agent-platform-on-aws|Plataforma multiagente en AWS]]
- [[lakehouse-analyst-agent|Agente Lakehouse Analyst]]
- [[pipeline-observability-agent|Agente de observabilidad de pipelines]]
- [[daily-cloud-cost-agent|Agente de costos diarios de la nube]]
- [[agent-for-soil-diagnosis|Agente para diagnóstico de suelos]]
- [[lost-order-alerts|Avisos de pedidos perdidos]]
- [[proposal-factory-with-ai-agents|Fábrica de propuestas con agentes]]
- [[homeowners-assembly-assistant|Asistente para asambleas de vecinos]]
