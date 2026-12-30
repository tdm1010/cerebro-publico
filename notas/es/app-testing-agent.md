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

## Ficha
- **Mercado**: Pagos digitales
- **Empresa**: Una fintech de pagos con app propia
- **Hasta dónde llegó**: Prueba de concepto, entregada y aceptada
- **Mi papel**: Lideré el proyecto; el código lo escribió un desarrollador del equipo
- **Tamaño**: 8 tipos de revisión, 4 resultados posibles y un reporte de 8 secciones
- **A quién le sirve**: Cualquier equipo que repite a mano las mismas pruebas antes de publicar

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

## Números
- **8** tipos de revisión
- **3** repeticiones seguidas para marcar un ciclo
- **120 s** de límite por corrida, por defecto

## Lo que aprendí
«Bloqueado» no es lo mismo que «fallido». Confundirlos culpa a la app de algo que no hizo.

## Cuándo se usa cada resultado
| Resultado | Cuándo | Qué sigue |
|---|---|---|
| Aprobado | Hay evidencia suficiente de que funciona | Una persona ve la evidencia y decide |
| Fallido | La app hizo algo distinto a lo esperado | Lo revisa el equipo de desarrollo |
| Bloqueado | Sin acceso, sin permiso, sin datos o app caída | Quitar el obstáculo y volver a probar |
| No ejecutado | Esa revisión nunca empezó | Correrla antes de sacar conclusiones |

## Qué necesita el agente antes de probar
| Parte | Qué dice | ¿Obligatoria? |
|---|---|---|
| Título | Qué se prueba, en un renglón | Sí |
| Descripción | Para qué es el cambio | Sí |
| Criterios de aceptación | Cada uno con su resultado esperado | Sí |
| Guía del desarrollador | Qué camino seguir dentro de la app | Sí |
| Contexto adicional | Lo demás que convenga saber | No |

## Más a fondo
- **Una prueba, de principio a fin**: El agente sigue siempre seis pasos: revisa que tenga lo necesario, entra, llega a la pantalla, hace la acción principal, verifica el resultado y guarda la evidencia. Si al pedido le falta una parte obligatoria, regresa la lista de errores y no abre el navegador.
- **Qué hace cuando se atora**: Un agente puede tocar el mismo botón sin parar. Este se da cuenta cuando la misma acción o la misma imagen se repite tres veces seguidas y lo marca como ciclo. Además, cada corrida tiene un límite de 120 segundos por defecto.
- **Qué se guarda como evidencia**: Capturas de antes, de después y de cuando algo falla, el rastro del navegador, el registro y la instrucción exacta que recibió el agente. Un índice une cada criterio con su evidencia, así nadie tiene que buscar entre imágenes sueltas para revisar un resultado.
- **Revisa más de lo que está escrito**: Trabaja con escenarios escritos y con otros que solo se sobreentienden, como un dato equivocado o un usuario sin permiso. Los ordena por prioridad y en ocho tipos, entre ellos lo visual, la navegación, los permisos, los datos y lo que antes ya funcionaba.
- **Cómo se mejoraron las instrucciones**: Las instrucciones están separadas en cinco partes: comportamiento, revisión, formato del pedido, entrada y reporte. Si el reporte sale mal, solo se toca esa parte. Cada cambio empieza con una idea de qué va a mejorar y se compara con y sin el formato fijo.
- **Qué quedó fuera**: Una versión compartida, donde varias personas usen el mismo agente desde un solo lugar, se propuso para una segunda fase y no se construyó. También se le indicó no hacer nada destructivo en la app, así que esos casos siguen siendo de una persona.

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
