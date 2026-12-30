---
id: proposal-factory-with-ai-agents
tipo: proyecto
titulo: Fábrica de propuestas con agentes
resumen: Unos agentes escriben y otros revisan
claves: proposal, proposals, propuesta, propuestas, preventa, presales, qualify, calificar, oportunidad, opportunity, word, excel, mcp, fastmcp, claude, code, subagents, subagentes, documents, documentos, internal, tool, herramienta, interna
origen: pagina
---

# Fábrica de propuestas con agentes

## Qué es
Una propuesta técnica tomaba muchas horas de las personas más caras, y su calidad dependía de quién la escribiera. Construí un equipo de agentes que decide si una oportunidad vale la pena, escribe la propuesta y la revisa antes de entregarla. Es una herramienta interna que sigue evolucionando. Fechas: 2026.

## Ficha
- **Mercado**: Servicios de tecnología
- **Empresa**: Un equipo técnico que escribe propuestas para sus clientes
- **Hasta dónde llegó**: En uso interno y sigue cambiando
- **Mi papel**: La construí de principio a fin
- **Tamaño**: Cuatro agentes y dos programas de revisión; la primera prueba completa produjo un plan de 39 tareas
- **A quién le sirve**: Cualquier equipo que escribe documentos largos donde todo tiene que coincidir

## El reto
Los errores se descubrían tarde. Por ejemplo, un total que decía una cosa en el Word y otra en el Excel.

## Qué hice
- La construí de principio a fin.
- Le di a cada agente un solo trabajo: calificar, juntar lo que se sabe, escribir o revisar.
- Puse dos revisiones antes de entregar: programas para lo exacto y un agente para lo que debe tener sentido.
- Construí la conexión que sube los archivos a Google Drive.
- Comparé dos modelos antes de elegir uno.

## Arquitectura, paso a paso
1. **La oportunidad**
   - Notas y documentos: Lo que se sabe de la empresa y de lo que necesita. Sigue: Decide a quién le toca.
   - Decide a quién le toca (Claude Code): Recibe la oportunidad y llama al agente que corresponde en cada etapa. Sigue: ¿Vale la pena?.
2. **Entender**
   - ¿Vale la pena? (Agente que califica): Evalúa la oportunidad y entrega un reporte, antes de que alguien le dedique horas. Sigue: Junta lo que se sabe.
   - Junta lo que se sabe (Diagnóstico): Convierte notas y archivos sueltos en una sola base para escribir. Sigue: Escribe la propuesta.
3. **Escribir**
   - Escribe la propuesta (Agente de propuestas): Sigue las plantillas y trabaja sobre esa única base. Sigue: El Word y el Excel.
   - El Word y el Excel (openpyxl + python-docx): Salen como archivos de Office, listos para abrir y editar. Sigue: Revisa lo exacto.
4. **Dudar**
   - Revisa lo exacto (Python): Estructura, sumas y nombres, en cada archivo. Sigue: Revisa que tenga sentido.
   - Revisa que tenga sentido (Agente revisor): Compara los dos archivos y lee la propuesta como lo haría un revisor exigente. Sigue: Sube los archivos.
5. **Entregar**
   - Sube los archivos (FastMCP + Google Drive): Una conexión propia los lleva a la carpeta compartida. Sigue: El equipo la recibe.
   - El equipo la recibe (Lucid): Con los diagramas listos para quien lo va a construir.

## En todo el sistema
- Modelo elegido tras comparar dos
- Secciones buscadas por nombre

## Por qué está hecha así
Un programa atrapa lo exacto, como una suma. Un agente atrapa lo que no tiene sentido. Ninguno basta por sí solo.

## Qué se decidió y por qué
- **Archivos de Office, y no documentos de Google**: Dan más control del formato, y una propuesta tiene que verse bien.
- **Dos revisiones distintas**: Un programa revisa sumas y estructura sin cansarse. Un agente lee para encontrar lo que no suena bien.
- **Buscar cada sección por su nombre, y no por su posición**: Las plantillas cambian. Si el programa busca «el renglón 12», se rompe con el primer cambio.
- **Elegir el modelo comparando**: Probé dos antes de decidir.

## Qué salió mal y cómo se resolvió
- **Las partes dejaron de coincidir entre sí**: Las plantillas, los prompts y los revisores habían cambiado cada uno por su lado. Una auditoría los volvió a alinear.
- **Cifras que no coincidían entre dos archivos**: Antes se descubrían tarde. Ahora un programa revisa cada archivo y un agente compara uno con el otro antes de subirlos.

## Resultado
Se usa de forma interna y sigue evolucionando. No he medido cuántas horas ahorra, así que no doy una cifra.

## Números
- **4** agentes, cada uno con un solo trabajo
- **39** tareas en el primer plan que produjo
- **9** secciones en cada propuesta
- **9** avisos que se prenden solos

## Lo que aprendí
Un agente que escribe necesita otro que dude.

## Cada agente y su límite
| Agente | Qué entrega | Qué no puede hacer |
|---|---|---|
| Califica | Dos calificaciones, un semáforo y las preguntas abiertas | Rechazar una oportunidad: decide una persona |
| Junta | Un solo cuestionario de 30 a 40 preguntas | Preguntar lo que ya se contestó |
| Escribe | El plan en Excel y la propuesta en Word | Crear archivos antes de que alguien apruebe |
| Revisa | Una lista de problemas con el texto exacto | Corregir: solo reporta |

## Qué revisa el programa y qué el agente
| Ejemplo de problema | Quién lo encuentra | Cómo |
|---|---|---|
| Un hito sin entregable | El programa | La celda está vacía |
| Dos tareas con el mismo nombre | El programa | Compara todos los nombres |
| Un paso que depende de otro posterior | El programa | Sigue el orden de los hitos |
| Un alcance que termina en «etc.» | El agente | Busca promesas abiertas |
| Un servicio del plan que falta en los costos | El agente | Lee unas secciones contra otras |

## Más a fondo
- **Una oportunidad, paso a paso**: Alguien llena un formulario de 29 preguntas. El primer agente agrega información pública, califica y anota lo que falta. Una persona decide seguir. Otro agente escribe el plan y luego la propuesta, sección por sección. El programa revisa, el agente revisor duda y una persona aprueba.
- **Una calificación tiene que mostrar su evidencia**: El agente no puede decir solo que la oportunidad se ve bien. Cada calificación nombra el dato que la sostiene. También hay nueve avisos que se prenden solos, como falta de presupuesto, nadie que decida o una fecha poco realista. El resultado informa. No detiene a nadie.
- **De sesenta preguntas a treinta y tantas**: Cuando un proyecto necesita tres cuestionarios, pueden ser unas 60 preguntas, muchas repetidas. Un agente las une, quita lo que ya se sabe y marca cuáles son para platicar y cuáles puede contestar el cliente por su cuenta. La meta es quedar entre 30 y 40.
- **Cambiar una línea mueve muchas**: Si el cliente pide cambiar un servicio, ese servicio también está en el plan, el diagrama, los costos y el alcance. Antes de tocar algo, el agente que escribe anota todos los lugares a los que llega el cambio. Corregir solo el párrafo mencionado es como empiezan las contradicciones.
- **Qué probó la primera prueba y qué no**: La primera corrida completa dio un plan con 39 tareas y 8 hitos, y una propuesta de 9 secciones. Los dos pasaron todas las revisiones automáticas, con una advertencia falsa. Eso prueba que la forma está bien. No dice si la idea es buena; eso lo sigue juzgando una persona.
- **Lo que siempre escribe una persona**: Las consideraciones iniciales, es decir, lo que se entendió del cliente y lo que le importa, nunca se generan. Los agentes trabajan a partir de ese texto. Si el punto de partida también lo hiciera la IA, estaría construyendo sobre sus propias suposiciones.
- **Lo que todavía falta**: No se han medido las horas antes y después, así que no hay una cifra de ahorro. A los agentes también les faltan sus propios casos de prueba, para correrlos cuando cambien sus instrucciones. Hoy se revisa cada documento, pero eso no es lo mismo que probar al agente que lo escribió.

## Herramientas
Claude Code · MCP · FastMCP · Python · openpyxl · python-docx · Google Drive · Lucid

## Ver también
- [[multi-agent-platform-on-aws|Plataforma multiagente en AWS]]
- [[lakehouse-analyst-agent|Agente Lakehouse Analyst]]
- [[pipeline-observability-agent|Agente de observabilidad de pipelines]]
- [[app-testing-agent|Agente que prueba una app]]
- [[daily-cloud-cost-agent|Agente de costos diarios de la nube]]
- [[agent-for-soil-diagnosis|Agente para diagnóstico de suelos]]
- [[lost-order-alerts|Avisos de pedidos perdidos]]
- [[homeowners-assembly-assistant|Asistente para asambleas de vecinos]]
