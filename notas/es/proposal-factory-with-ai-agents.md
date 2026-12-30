---
id: proposal-factory-with-ai-agents
tipo: proyecto
titulo: Fábrica de propuestas con agentes
resumen: Unos agentes escriben y otros revisan
claves: proposal, proposals, propuesta, propuestas, factory, fabrica, preventa, presales, qualify, calificar, oportunidad, opportunity, word, excel, mcp, fastmcp, claude, code, subagents, subagentes, documents, documentos, internal, tool, herramienta, interna
origen: pagina
---

# Fábrica de propuestas con agentes

## Qué es
Una propuesta técnica tomaba muchas horas de las personas más caras, y su calidad dependía de quién la escribiera. Construí un equipo de agentes que decide si una oportunidad vale la pena, escribe la propuesta y la revisa antes de entregarla. Es una herramienta interna que sigue evolucionando. Fechas: 2026.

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
   - Revisa lo exacto (Python): Estructura, sumas y que los dos archivos digan lo mismo. Sigue: Revisa que tenga sentido.
   - Revisa que tenga sentido (Agente revisor): Lee la propuesta como lo haría un revisor exigente. Sigue: Sube los archivos.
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
- **Cifras que no coincidían entre dos archivos**: Antes se descubrían tarde. Ahora un programa compara el Word y el Excel antes de subirlos.

## Resultado
Se usa de forma interna y sigue evolucionando. No he medido cuántas horas ahorra, así que no doy una cifra.

## Lo que aprendí
Un agente que escribe necesita otro que dude.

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
