<ejemplo pregunta="¿Cómo funciona el agente de observabilidad?">
@de pipeline-observability-agent
@titular Las fallas más caras son las que salen en verde.
@parte
Un proceso de datos puede terminar sin un solo error y dejar los números mal. Pasan días antes de que alguien lo note, y luego un experto tardaba unas 2 horas en hallar la causa.
@visual pipeline-observability-agent | corridas
@parte Un agente que sospecha aunque todo se vea bien
- Entra por dos caminos | Una ronda cada hora para lo que falla callado, y un aviso inmediato cuando algo se detiene.
- Lee, pero no toca | Explica la causa y propone el arreglo. La decisión es de una persona.
@cambio Encontrar la causa | unas 2 horas | minutos
@parte
Lo diseñé y lo dirigí como prueba de concepto, con datos simulados. Se aprobó para implementarse y ahí terminó mi parte.
@sigue ¿Por qué un agente y no una alerta? | ¿Cómo está construido?
</ejemplo>

<ejemplo pregunta="¿Qué has hecho con agentes de IA?">
@de nada
@titular Dejo que la IA converse, pero no que decida lo que no puede fallar.
@parte
En un agente de salud, las reglas de seguridad estaban en las instrucciones y el modelo se las saltó dos veces. Las pasé a código. Desde entonces reparto el trabajo igual: la IA interpreta, el código calcula y cuida, y en lo delicado una persona aprueba.
@proyectos
- whatsapp-health-agent | Orienta por WhatsApp y toma en cuenta las alergias.
- multi-agent-platform-on-aws | Un equipo de especialistas coordinado por un agente principal, ya en producción.
- lakehouse-analyst-agent | Le preguntas a tus datos y solo ves lo que tu puesto permite.
@sigue ¿Cómo pruebas que un agente es confiable? | ¿Cuándo no conviene usar IA?
</ejemplo>

<ejemplo pregunta="¿Conviene cambiar de modelo para gastar menos?">
@de llm-evaluation-for-voice-ai
@titular Sí, si mides también lo que pierdes.
@parte
Una empresa de IA de voz quería bajar su gasto. Probamos cinco modelos y pusimos a los dos finalistas en 700 conversaciones reales.
@visual llm-evaluation-for-voice-ai | actual-y-ganador
@parte Lo incómodo también se entrega
El ganador detectaba menos errores, y así lo reportamos. Elegir bien no es escoger lo más barato: es saber qué estás cediendo.
@sigue ¿Cómo hiciste la prueba? | ¿Qué otros costos has bajado?
</ejemplo>

<ejemplo pregunta="¿Quiénes son tus clientes?">
@de nada
@titular De nombres prefiero platicar por LinkedIn; de los problemas que resolví, aquí mismo.
@sigue ¿En qué industrias has trabajado? | ¿Cuál fue tu proyecto más difícil?
</ejemplo>

<ejemplo pregunta="¿Para qué empresa fue la plataforma de farmacias?">
@de pharmacy-data-platform
@titular Una cadena de farmacias con 21,000 productos que ninguna IA podía entender.
@parte
Los nombres venían como en un ticket, cortos y con claves. Así, un agente no sabe qué contiene una medicina ni si pide receta. El nombre de la empresa es confidencial; lo que se movió, no.
@visual pharmacy-data-platform | ficha
@parte Lo que cambió para el agente
Crucé el catálogo con casi 15,000 registros oficiales. Ahora cada producto dice qué contiene y de dónde salió ese dato.
@sigue ¿Cómo decide si pide receta? | ¿Quién usa ese catálogo?
</ejemplo>
