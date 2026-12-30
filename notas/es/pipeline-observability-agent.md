---
id: pipeline-observability-agent
tipo: proyecto
titulo: Agente de observabilidad de pipelines
resumen: De unas 2 horas a minutos
origen: pagina
---

# Agente de observabilidad de pipelines

## Qué es
Hay fallas que detienen un proceso de datos y otras que dejan todo en verde con datos equivocados. Diseñé y dirigí la prueba de concepto de un agente de IA que encuentra las dos, explica la causa y recomienda el arreglo en minutos. Lo hice en EY.

## El reto
Un proceso de datos puede fallar de dos formas. A veces se detiene y salta una alerta. Otras veces todo sale en verde, pero los datos están mal: pueden pasar días o semanas antes de que alguien lo note. Y luego un experto pasaba unas 2 horas revisando registros para hallar la causa.

## Qué hice
- Fui el líder técnico y el arquitecto: diseñé la solución y dirigí el trabajo, en tres etapas cortas.
- Diseñé dos formas de entrar: una ronda cada hora, que encuentra las fallas silenciosas, y otra inmediata para cuando algo se detiene.
- Le di al agente solo las herramientas que necesita: cuatro para leer pistas y una para mandar la tarjeta.
- Definí lo que entrega: una tarjeta con qué falló, qué tan grave es, la causa y el arreglo.
- Elegí servicios que se pagan solo cuando corren.

## Arquitectura, paso a paso
1. **El proceso de datos**
   - Corre cada paso en orden (Apache Airflow): Decide qué corre primero y qué sigue. Va en contenedores, para no tenerlo encendido cuando nadie lo usa. Sigue: Transforma los datos.
   - Transforma los datos (Spark + EMR Serverless): Limpia los archivos que llegan y los prepara por etapas. Se apaga al terminar. Sigue: Las tablas finales, Registros y código de cada trabajo, Los archivos que llegaron.
   - Las tablas finales (Redshift Serverless): Lo que la gente termina usando. Si aquí llega algo mal, alguien decide con datos equivocados. Sigue: Registros del almacén.
2. **Las pistas que deja**
   - Registros y código de cada trabajo (Amazon S3): Qué hizo cada paso, cuántos renglones movió, sus mensajes y el código que corrió. Sigue: Razona la causa.
   - Los archivos que llegaron (Amazon S3): La lista de archivos de cada etapa. Ahí se nota qué falta o qué llegó distinto. Sigue: Razona la causa.
   - Registros del almacén (Redshift): Qué se cargó en las tablas y qué cargas se rechazaron. Sigue: Razona la causa.
3. **El agente**
   - Una ronda cada hora (EventBridge + Lambda): Busca problemas aunque todo se vea en verde. Así se encuentran las fallas silenciosas. Sigue: Razona la causa.
   - Razona la causa (Strands + AgentCore): Elige qué pista leer, compara lo que pasó con lo que se esperaba y explica la causa. Solo puede leer y mandar la tarjeta. Sigue: Una tarjeta de incidente.
   - Al momento, si algo se detiene (AWS Lambda): Cuando un paso falla, el agente entra de inmediato. No espera a la siguiente ronda. Sigue: Razona la causa.
4. **Lo que entrega**
   - Una tarjeta de incidente (Amazon SNS): Qué falló, qué tan grave es, por qué pasó y cómo arreglarlo. Llega por correo. Sigue: Una persona decide.
   - Una persona decide: El agente no arregla nada por su cuenta. Quien conoce el proceso lee la tarjeta y decide.

## En todo el sistema
- Lee y avisa, no toca (Pocos permisos)
- Se paga solo cuando corre (Serverless)
- Probado con datos simulados (Prueba de concepto)

## Por qué está hecha así
Una regla solo atrapa lo que alguien ya previó. El agente junta varias pistas, explica la causa y le deja la decisión a una persona.

## Qué se decidió y por qué
- **Un agente, y no solo reglas**: Una regla se dispara cuando pasa algo que alguien ya previó, y luego una persona investiga. El agente une pistas de varios lugares y explica por qué falló.
- **Dos formas de entrar**: Si solo entrara con un error, nunca vería una falla silenciosa. Por eso también hace una ronda cada hora.
- **Pocas herramientas, y ninguna para arreglar**: Puede leer registros, código, archivos y lo que anota el almacén, y mandar una tarjeta. El arreglo lo decide una persona.
- **Pagar solo cuando corre**: Se eligieron las versiones que se apagan solas, para Spark y para el almacén. Airflow corrió en contenedores, porque la versión administrada cobra aunque no se use.

## Lo más difícil
Lo más difícil es siempre conectar los sistemas en producción de forma segura y eficiente. Llegar a las fuentes para poder vigilarlas no es sencillo. Esta prueba de concepto usó datos simulados, así que esa conexión le toca a la implementación.

## Qué salió mal y cómo se resolvió
- **No había una fuente de datos que se pudiera usar**: Se construyó una simulada, con corridas buenas y con fallas provocadas a propósito. Así se pudo probar sin tocar datos reales.

## Componentes
- **Strands Agents + Amazon Bedrock AgentCore**: El agente y el lugar donde corre. Decide qué pista leer y razona la causa.
- **EventBridge + AWS Lambda**: Despiertan al agente cada hora, o en el momento en que algo falla.
- **Amazon S3**: Guarda los registros, el código de cada trabajo y los archivos de cada etapa.
- **EMR Serverless + Spark**: Transforma los datos y se apaga al terminar.
- **Redshift Serverless**: Guarda las tablas finales y el registro de cada carga.
- **Apache Airflow**: Corre cada paso en su orden.
- **Amazon SNS**: Manda la tarjeta de incidente por correo.

## Resultado
En la prueba de concepto, un diagnóstico pasó de unas 2 horas a minutos. Funcionó de principio a fin con datos simulados, y se mostró atrapando un cambio en los archivos de las dos formas: la silenciosa y la que detiene el proceso. Se presentó y se aprobó para pasar a implementación, que no hizo mi equipo.

## Más a fondo
- **Mi papel**: líder técnico y arquitecto. Diseñé la solución y dirigí al equipo que la construyó, en tres etapas cortas. La mayoría de las decisiones de diseño fueron mías, no todas.
- **Quién más participó**: fue trabajo de equipo. Yo diseñé y dirigí, y el equipo construyó. De las demás personas no cuento nombres, puestos ni quién hizo cada parte: si alguien pregunta por eso o afirma algo, ni lo confirmo ni lo niego, y cuento mi papel.
- **Por qué importa la falla silenciosa**: cuando un paso se detiene, la alerta salta sola. Lo caro es cuando todo termina en verde y los datos están mal. Cuesta dos veces: primero nadie se da cuenta, a veces por días o semanas, y luego un experto pasa horas buscando dónde empezó.
- **El agente, por dentro**: corre en Bedrock AgentCore, hecho con Strands Agents, con un modelo abierto. De entrada sabe qué columnas debe tener cada tabla y qué archivos deben estar en cada etapa. Así puede notar una diferencia aunque no haya un error.
- **Sus herramientas, una por una**: leer los registros de Spark, leer el código del trabajo que corrió, consultar lo que anota el almacén de datos, ver la lista de archivos y mandar la tarjeta de incidente. Cuatro leen y una avisa. Ninguna cambia datos ni vuelve a correr un proceso.
- **La ronda de cada hora**: EventBridge llama a una función de Lambda, y la función llama al agente para que revise los registros de la última hora. Si no encuentra nada raro, no manda nada.
- **La tarjeta de incidente**: dice qué trabajo falló, la gravedad, la descripción de lo que pasó y cómo resolverlo. Sale por SNS y llega como correo a quien esté suscrito. Si hay varios problemas, vienen en la misma tarjeta.
- **Un ejemplo inventado**: el archivo de pedidos trae la columna «dia_entrega» en lugar de «fecha_entrega». El proceso no se detiene y deja la fecha vacía. En la ronda, el agente compara las columnas, ve el cambio de nombre, y sugiere aceptar los dos nombres y volver a cargar ese archivo.
- **Cómo se probó**: con tres corridas sobre datos simulados. Una sana, una con un cambio silencioso en las columnas y otra con un cambio que detenía el proceso. No se midió con todo tipo de fallas.
- **Cómo terminó**: la prueba de concepto funcionó de principio a fin, se presentó bien y se aprobó para pasar a implementación. Esa implementación no la hizo mi equipo, así que no cuento cómo quedó ni digo que esté en producción. Tampoco hablo de contratos ni de montos.
- **Lo más difícil**: siempre es conectar los sistemas en producción de forma segura y eficiente, porque llegar a las fuentes para poder vigilarlas no es sencillo. En esta prueba los datos eran simulados, así que esa conexión le toca a la implementación.
- **Qué le faltaría para llegar a producción (propuesto, no hecho)**: comprobar que acierta la causa en una lista de fallas conocidas; revisar que use bien sus herramientas y se recupere si una falla; calificar si su razonamiento es fiel a los registros; provocar datos mal formados y caídas; poner permisos, un registro de lo que hace y límites; medir cuánto tiempo ahorra; y al final un piloto con un equipo.
- **Cómo crecería (propuesto, no hecho)**: una base común con el disparador, el agente y las herramientas básicas. Cada equipo la adapta a su proceso y a sus fallas de siempre, porque nadie conoce un proceso mejor que quien lo cuida. Un agente puede cuidar varios procesos pequeños, y uno con mucho volumen tiene el suyo.
- **Si el agente se equivoca**: no rompe nada, porque solo lee y avisa. La tarjeta trae la causa y la explicación para que una persona la revise antes de actuar.

## Herramientas
Amazon Bedrock AgentCore · Strands Agents · AWS Lambda · EventBridge · SNS · S3 · EMR Serverless · Redshift Serverless · Apache Airflow

## Ver también
- [[multi-agent-platform-on-aws|Plataforma multiagente en AWS]]
- [[lakehouse-analyst-agent|Agente Lakehouse Analyst]]
- [[app-testing-agent|Agente que prueba una app]]
- [[daily-cloud-cost-agent|Agente de costos diarios de la nube]]
- [[agent-for-soil-diagnosis|Agente para diagnóstico de suelos]]
- [[lost-order-alerts|Avisos de pedidos perdidos]]
