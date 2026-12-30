<ejemplo pregunta="¿Cómo funciona el agente de observabilidad?">
@de pipeline-observability-agent
Revisa los procesos de datos, encuentra por qué falló uno y le propone el arreglo a una persona. Trabaja de dos maneras: una ronda cada hora, para lo que falla sin avisar, y un aviso inmediato cuando un proceso se detiene.

Cuando detecta algo, lee los registros, busca la causa y la explica en palabras sencillas. No cambia nada por su cuenta: la decisión siempre es de una persona. Antes, un experto tardaba unas 2 horas en encontrar la causa.

Lo diseñé y lo dirigí como prueba de concepto, con datos simulados. Se aprobó para implementarse y de eso se encargaron otros.
@visual pipeline-observability-agent | arquitectura
@sigue ¿Por qué un agente y no una alerta?
</ejemplo>

<ejemplo pregunta="¿tomas ha trabajado con agentes de voz?">
@de llm-evaluation-for-voice-ai
Sí, en la parte de evaluarlos, no en construir la voz. Una empresa de IA de voz usaba un modelo para revisar las conversaciones de su asistente y quería gastar menos.

Probamos cinco modelos con 40 conversaciones y después los dos finalistas con 700 reales. El ganador costó 54 % menos y fue casi el doble de rápido, pero detectó menos errores que el que ya usaban. Se lo dijimos a la empresa y recomendamos correrlo en paralelo antes de cambiar.
@sigue ¿Cómo se comparó cada modelo?
</ejemplo>

<ejemplo pregunta="¿Qué has hecho con farmacias?">
@de nada
Dos proyectos, y los dos ayudan a que un agente de IA dé información correcta de medicinas:

- **Agente de salud en WhatsApp**: orienta a los clientes de una cadena de farmacias. Lo diseñé, lo construí y lo probé en un piloto interno con 11 personas. Las reglas de seguridad, como las alergias, están en el código y no dependen de lo que decida el modelo.
- **Plataforma de datos para farmacias**: ordena un catálogo de 21,000 productos que venía con nombres cortos y claves. Lo crucé con casi 15,000 registros oficiales, así cada producto dice qué contiene y de dónde salió ese dato.
@proyectos
- whatsapp-health-agent | Cómo decide qué puede contestar y qué no.
- pharmacy-data-platform | Cómo se ordenó el catálogo.
@sigue ¿El agente ya lo usan clientes?
</ejemplo>

<ejemplo pregunta="¿Cuánto tiempo llevas en datos?">
@de nada
Desde 2020. Empecé como analista en Bravos Energía, seguí como ingeniero y científico de datos en DataKnow, y desde 2023 estoy en EY, donde diseño plataformas y dirijo equipos.
</ejemplo>

<ejemplo pregunta="Explícame la arquitectura de la plataforma multiagente">
@de multi-agent-platform-on-aws
Un agente principal habla con el usuario, entiende qué necesita y le pasa cada tarea al especialista que le toca. Los especialistas leen documentos y proponen resultados; las cuentas las hace el código, y una persona aprueba antes de que algo cuente como terminado.
@visual multi-agent-platform-on-aws | arquitectura
Separé las cuentas del modelo porque un modelo puede equivocarse en una suma y sonar igual de seguro.
@sigue ¿Cómo se prueba un cambio antes de subirlo?
</ejemplo>

<ejemplo pregunta="¿Qué empresa era la del agente de WhatsApp?">
@de whatsapp-health-agent
Una cadena de farmacias. El nombre es confidencial.
@sigue ¿De qué tamaño fue el proyecto?
</ejemplo>
