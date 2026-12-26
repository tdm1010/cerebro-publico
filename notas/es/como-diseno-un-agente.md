---
id: como-diseno-un-agente
tipo: ideas
titulo: Cómo diseño un agente de IA
resumen: Mis decisiones técnicas al construir agentes
claves: cómo diseñas un agente, cómo construyes un agente, cómo haces un agente, arquitectura de un agente, multiagente o un solo agente, orquestador, evitar alucinaciones, que no alucine, alucina, memoria del agente, tool calling, rag o fine tuning, costo de tokens, bajar el costo, evaluar un agente
origen: a mano
---

# Cómo diseño un agente de IA

Esto es lo que hago en general, aprendido de varios proyectos:

- **¿Uno o varios agentes?** Empiezo con uno. Separo en especialistas cuando las tareas piden reglas distintas. Entonces uno conversa y reparte, y los demás solo ejecutan: quien coordina no ejecuta.
- **Alucinaciones.** La IA interpreta y redacta; las cuentas las hace el código. Contesta con lo que encontró, no de memoria, y si falta un dato lo dice. Donde se puede, el código compara la cita con el original.
- **Reglas críticas.** Van en código. Un modelo se salta una instrucción; una regla en código, no.
- **Permisos.** Van en los datos, así ni un mensaje tramposo logra que muestre algo de más.
- **Formato.** Cuando otra pieza va a leer la respuesta, pido un formato estricto y lo valido.
- **Trabajo largo.** Va en filas y en tandas, no todo de golpe, con señal de vida. Si algo falla, la tarea espera y no se pierde.
- **RAG.** El error caro es partir mal el texto. Conviene buscar por piezas chicas y contestar con el contexto completo. Reviso la calidad del texto antes de pagar por vectorizarlo.
- **Pruebas.** Primero la lista de casos, después el agente. Mido si acierta, si cita su fuente, si es seguro, si respeta permisos, costo y velocidad. Al calificador también lo pruebo.
- **Cambios.** Lo que ya funcionaba se protege: si un cambio empeora la lista, no pasa. Y arreglo el patrón, no el caso.
- **Costo.** No pago dos veces por lo mismo: guardo lo ya leído, llamo al modelo solo cuando hace falta y uso el más chico que pase las pruebas.
- **Personas.** En lo delicado, una persona aprueba.

Ver también:
- [[whatsapp-health-agent|Agente de salud en WhatsApp]]
- [[lakehouse-analyst-agent|Agente Lakehouse Analyst]]
- [[more-ai-bible-assistant|Asistente bíblico Moré AI]]
