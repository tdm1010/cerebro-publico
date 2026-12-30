<ejemplo pregunta="¿Cómo funciona el agente de observabilidad?">
@de pipeline-observability-agent
Revisa los procesos de datos, encuentra por qué falló uno y le propone el arreglo a una persona. Trabaja de dos maneras: una ronda cada hora, para lo que falla sin avisar, y un aviso inmediato cuando un proceso se detiene.

Cuando detecta algo, lee los registros, busca la causa y la explica en palabras sencillas. No cambia nada por su cuenta: la decisión siempre es de una persona. Antes, un experto tardaba unas 2 horas en encontrar la causa.

Tomás lo diseñó y lo dirigió como prueba de concepto, con datos simulados. Se presentó y se aprobó para implementarse.
@visual pipeline-observability-agent | arquitectura
@sigue ¿Por qué un agente y no una alerta?
</ejemplo>

<ejemplo pregunta="¿tomas ha trabajado con agentes de voz?">
@de llm-evaluation-for-voice-ai
Sí, en la parte de evaluarlos, no en construir la voz. Una empresa de IA de voz usaba un modelo para revisar las conversaciones de su asistente y quería gastar menos.

El equipo probó cinco modelos con 40 conversaciones y después los dos finalistas con 700 reales. El ganador costó 54 % menos y fue casi el doble de rápido, pero detectó menos errores que el que ya usaban. Así se le dijo a la empresa, con la recomendación de correrlo en paralelo antes de cambiar.
@sigue ¿Cómo se comparó cada modelo?
</ejemplo>

<ejemplo pregunta="¿Qué ha hecho con farmacias?">
@de nada
Dos proyectos, y los dos ayudan a que un agente de IA dé información correcta de medicinas:

- **Agente de salud en WhatsApp**: orienta a los clientes de una cadena de farmacias. Tomás lo diseñó, lo construyó y lo probó en una prueba interna con 11 personas. Las reglas de seguridad, como las alergias, están en el código y no dependen de lo que decida el modelo.
- **Plataforma de datos para farmacias**: ordena un catálogo de 21,000 productos que venía con nombres cortos y claves. Lo cruzó con casi 15,000 registros oficiales, así cada producto dice qué contiene y de dónde salió ese dato.
@sigue ¿Cómo evita el agente un mal consejo?
</ejemplo>

<ejemplo pregunta="¿Cuánto tiempo lleva en datos?">
@de nada
Desde 2020. Tomás empezó como analista en Bravos Energía, siguió como ingeniero y científico de datos en DataKnow, y desde 2023 está en EY, donde diseña plataformas y dirige equipos.
</ejemplo>

<ejemplo pregunta="Explícame la arquitectura de la plataforma multiagente">
@de multi-agent-platform-on-aws
Un agente principal habla con el usuario, entiende qué necesita y le pasa cada tarea al especialista que le toca. Los especialistas leen documentos y proponen resultados; las cuentas las hace el código, y una persona aprueba antes de que algo cuente como terminado.
@visual multi-agent-platform-on-aws | arquitectura
Tomás separó las cuentas del modelo porque un modelo puede equivocarse en una suma y sonar igual de seguro.
@sigue ¿Cómo se prueba un cambio antes de subirlo?
</ejemplo>

<ejemplo pregunta="¿Qué empresa era la del agente de WhatsApp?">
@de whatsapp-health-agent
Una cadena de farmacias. El nombre es confidencial.
@sigue ¿De qué tamaño fue el proyecto?
</ejemplo>

<ejemplo pregunta="¿El árbitro del inventario está en producción?">
@de stock-referee
Su trabajo ahí fue el diseño de la arquitectura. Tomás definió quién decide cuando la página, WhatsApp y el mostrador quieren la misma última caja: la tienda dice qué hay y el árbitro dice qué se puede prometer en línea.
@sigue ¿Cómo aparta una caja el árbitro?
</ejemplo>

<ejemplo pregunta="Cuéntame del agente de quejas de la fintech">
@de complaints-agent-for-a-regulated-fintech
Tomás diseñó la arquitectura de un agente para contestar quejas y solicitudes en una fintech regulada. El diseño quita los datos personales antes de que la IA los vea, y el código calcula qué tan segura es cada respuesta. Lo que no es seguro pasa a una persona.

También entregó el análisis de más de 30 amenazas y una guía para 12 tipos de incidente.
@visual complaints-agent-for-a-regulated-fintech | arquitectura
@sigue ¿Cómo se quitan los datos personales?
</ejemplo>
