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

## Ficha
- **Mercado**: Farmacéutica, operación de datos
- **Empresa**: Una biofarmacéutica, en EY
- **Hasta dónde llegó**: Prueba de concepto, aprobada para implementarse
- **Mi papel**: Líder técnico y arquitecto
- **Tamaño**: 3 corridas probadas, con datos simulados
- **A quién le sirve**: Equipos que cuidan procesos de datos todos los días

## El reto
Un proceso de datos puede fallar de dos formas. A veces se detiene y salta una alerta. Otras veces todo sale en verde, pero los datos están mal: pueden pasar días o semanas antes de que alguien lo note. Y luego un experto pasaba unas 2 horas revisando registros para hallar la causa.

## Qué hice
- Fui el líder técnico y el arquitecto: diseñé la solución y dirigí el trabajo, en tres etapas cortas.
- Diseñé dos formas de entrar: una ronda cada hora, que encuentra las fallas silenciosas, y otra inmediata para cuando algo se detiene.
- Le di al agente solo las herramientas que necesita: cuatro para leer pistas y una para mandar la tarjeta.
- Definí lo que entrega: una tarjeta con qué falló, qué tan grave es, la causa y el arreglo.
- Elegí servicios que se pagan solo cuando corren.

## Arquitectura, paso a paso
1. **La fuente de prueba**
   - Crea datos de prueba (AWS Lambda): No había una fuente que se pudiera usar, así que se construyó una. Esta función contesta con datos inventados, buenos o con una falla a propósito. Sigue: Los entrega.
   - Los entrega (API Gateway): La puerta de esa fuente. El proceso pide aquí los datos, como lo haría con un sistema de verdad, y los recibe en JSON. Sigue: Dirige cada paso.
2. **Quien dirige**
   - Dirige cada paso (Apache Airflow, en Docker): Pide los datos, guarda cada tabla por separado y arranca cada paso en su orden. También despierta al agente. Sigue: Datos como llegan, Despierta al agente.
3. **El proceso de datos**
   - Datos como llegan (Amazon S3): La primera parada. Cada tabla se guarda tal como vino, para poder volver siempre al original. Sigue: Corrige los tipos, Razona la causa.
   - Corrige los tipos (EMR Serverless): Un trabajo de Spark convierte textos en fechas y números, y hace la limpieza básica. Se apaga al terminar. Sigue: Datos limpios, Registros y código.
   - Datos limpios (Amazon S3): La segunda parada: los mismos datos, ya con el tipo correcto. Sigue: Arma las tablas.
   - Arma las tablas (EMR Serverless): Otro trabajo de Spark actualiza las tablas finales con lo nuevo. Sigue: Tablas terminadas, Registros y código.
   - Tablas terminadas (Amazon S3): Las tablas listas para cargarse, guardadas como archivos. Sigue: Tablas para consultar.
   - Tablas para consultar (Redshift Serverless): Carga las tablas con COPY, y aquí las consulta la gente. También anota cada carga, y eso lo lee el agente. Sigue: Razona la causa.
   - Registros y código (Amazon S3): Aquí dejan los dos trabajos de Spark lo que hicieron, sus mensajes y el código que corrió. Es la pista principal del agente. Sigue: Razona la causa.
4. **Agente**
   - Despierta al agente (AWS Lambda): Llama al agente con una orden corta: revisa los registros y avisa solo si hace falta. Corre cada hora, y también cuando un paso falla. Sigue: Razona la causa.
   - Razona la causa (Bedrock AgentCore + Strands): Sabe qué columnas y archivos debería haber. Elige qué pista leer, compara y explica la causa. Tiene cinco herramientas: cuatro leen y una avisa. Sigue: Manda la tarjeta.
   - Manda la tarjeta (Amazon SNS): La tarjeta de incidente llega por correo al equipo: qué falló, qué tan grave es, por qué y cómo arreglarlo. Sigue: Una persona decide.
   - Una persona decide: El agente no arregla nada por su cuenta. Quien conoce el proceso lee la tarjeta y decide.

## En todo el sistema
- Lee y avisa, no toca (Pocos permisos)
- Se paga solo cuando corre (Serverless)
- Probado con datos simulados (Prueba de concepto)

## Por qué está hecha así
Una regla solo atrapa lo que alguien ya previó. El agente junta varias pistas, explica la causa y le deja la decisión a una persona.

## Qué se decidió y por qué
- **Dos formas de entrar**: Si solo entrara con un error, nunca vería una falla silenciosa. Por eso también hace una ronda cada hora.
- **Pocas herramientas, y ninguna para arreglar**: Puede leer registros, código, archivos y lo que anota el almacén, y mandar una tarjeta. El arreglo lo decide una persona.
- **EMR Serverless, y no un clúster de EMR**: Un clúster siempre encendido cobra aunque no corra nada, y alguien lo tiene que administrar. Este arranca con el trabajo y se apaga al terminar.
- **Redshift Serverless, y no uno fijo**: La misma razón: se paga por las consultas y no hay un clúster que cuidar.
- **Airflow en Docker, y no el administrado**: La versión administrada de Amazon (MWAA) cobra todo el tiempo. Para una prueba de concepto, bastaba un contenedor.

## Lo más difícil
Lo más difícil es siempre conectar los sistemas en producción de forma segura y eficiente. Llegar a las fuentes para poder vigilarlas no es sencillo. Esta prueba de concepto usó datos simulados, así que esa conexión le toca a la implementación.

## Qué salió mal y cómo se resolvió
- **No había una fuente de datos que se pudiera usar**: Se construyó una simulada: una función de Lambda detrás de API Gateway, que contesta como un sistema de verdad. Da datos buenos o con una falla a propósito. Así se pudo probar sin tocar datos reales.

## Componentes
- **Strands Agents + Amazon Bedrock AgentCore**: El agente y el lugar donde corre. Decide qué pista leer y razona la causa.
- **AWS Lambda**: Una crea los datos de prueba. Otra despierta al agente cada hora, o cuando algo falla.
- **Amazon API Gateway**: La puerta de la fuente de prueba, como si fuera un sistema de verdad.
- **Amazon S3**: Guarda los registros, el código de cada trabajo y los archivos de cada etapa.
- **EMR Serverless + Spark**: Transforma los datos y se apaga al terminar.
- **Redshift Serverless**: Guarda las tablas finales y el registro de cada carga.
- **Apache Airflow**: Corre cada paso en su orden y llama al agente. Corrió en Docker.
- **Amazon SNS**: Manda la tarjeta de incidente por correo.

## Resultado
En la prueba de concepto, un diagnóstico pasó de unas 2 horas a minutos. Funcionó de principio a fin con datos simulados, y se mostró atrapando un cambio en los archivos de las dos formas: la silenciosa y la que detiene el proceso. Se presentó y se aprobó para pasar a implementación. Mi parte terminó ahí: implementarla quedó en manos de otros.

## Cinco herramientas, y ninguna cambia datos
| Herramienta | Para qué le sirve |
|---|---|
| Leer los registros de Spark | Ver qué hizo cada trabajo |
| Leer el código del trabajo | Entender qué debía hacer |
| Consultar los registros del almacén | Saber qué se cargó |
| Ver la lista de archivos | Notar si falta alguno |
| Mandar la tarjeta | Avisar a una persona |

## Más a fondo
- **Mi papel**: líder técnico y arquitecto. Diseñé la solución y dirigí al equipo que la construyó, en tres etapas cortas. Las decisiones de diseño fueron mías.
- **Quién más participó**: fue trabajo de equipo. Yo diseñé y dirigí, y el equipo construyó. De las demás personas no cuento nombres, puestos ni quién hizo cada parte: si alguien pregunta por eso o afirma algo, ni lo confirmo ni lo niego, y cuento mi papel.
- **Por qué importa la falla silenciosa**: cuando un paso se detiene, la alerta salta sola. Lo caro es cuando todo termina en verde y los datos están mal. Cuesta dos veces: primero nadie se da cuenta, a veces por días o semanas, y luego un experto pasa horas buscando dónde empezó.
- **El agente, por dentro**: corre en Bedrock AgentCore, hecho con Strands Agents, con un modelo abierto. De entrada sabe qué columnas debe tener cada tabla y qué archivos deben estar en cada etapa. Así puede notar una diferencia aunque no haya un error.
- **Sus herramientas, una por una**: leer los registros de Spark, leer el código del trabajo que corrió, consultar lo que anota el almacén de datos, ver la lista de archivos y mandar la tarjeta de incidente. Cuatro leen y una avisa. Ninguna cambia datos ni vuelve a correr un proceso.
- **La arquitectura de AWS, de principio a fin**: una función de Lambda detrás de API Gateway hace de fuente y contesta con datos inventados en JSON. Airflow los pide, guarda cada tabla por separado en S3 y arranca los pasos. Un trabajo de Spark en EMR Serverless corrige los tipos y deja los datos limpios en una segunda zona de S3. Otro trabajo de Spark arma las tablas finales, también en S3, y Redshift Serverless las carga con COPY. Los dos trabajos dejan sus registros y su código en un bucket de S3. Airflow llama a una función de Lambda, la función despierta al agente en Bedrock AgentCore, y el agente avisa por SNS.
- **La ronda de cada hora**: Airflow llama a una función de Lambda, y la función llama al agente con una orden corta: revisa los registros y avisa solo si hace falta. Mira los de la última hora. Si no encuentra nada raro, no manda nada.
- **La respuesta inmediata**: cuando un paso del proceso falla, el agente entra en ese momento y no espera a la ronda.
- **Los pasos del proceso**: pedir los datos y guardarlos, corregir los tipos, armar las tablas, crear la tabla en el almacén, cargarla y actualizar el catálogo. En la falla ruidosa se detiene el paso que arma las tablas, y los que siguen ya no corren. En la silenciosa todos terminan bien.
- **En qué se va el tiempo con una falla silenciosa**: primero en darse cuenta, días o semanas, porque ningún paso reporta error y la descubre una persona que usa los datos. Luego en encontrar la causa: un experto revisa registros y tablas a mano. Y al final hay que volver a cargar el periodo que salió mal.
- **Un agente contra reglas fijas**: una regla detecta y avisa, pero solo lo que alguien ya programó, y una falla nueva pide código nuevo. Muchas alertas cansan y la gente deja de leerlas. El agente relaciona registros, código, archivos y cargas, y dice por qué falló en palabras claras.
- **Qué se eligió y contra qué**: EMR Serverless en vez de un clúster de EMR; Redshift Serverless en vez de un Redshift fijo; Airflow en Docker en vez de MWAA, la versión administrada. La razón es la misma en los tres: no pagar por algo encendido sin uso ni tener que administrarlo. Y una fuente propia, porque no había una a la que conectarse.
- **La tarjeta de incidente**: dice qué trabajo falló, la gravedad, la descripción de lo que pasó y cómo resolverlo. Sale por SNS y llega como correo a quien esté suscrito. Si hay varios problemas, vienen en la misma tarjeta.
- **Un ejemplo inventado**: el archivo de pedidos trae la columna «dia_entrega» en lugar de «fecha_entrega». El proceso no se detiene y deja la fecha vacía. En la ronda, el agente compara las columnas, ve el cambio de nombre, y sugiere aceptar los dos nombres y volver a cargar ese archivo.
- **Cómo se probó**: con tres corridas sobre datos simulados. Una sana, una con un cambio silencioso en las columnas y otra con un cambio que detenía el proceso. No se midió con todo tipo de fallas.
- **Cómo terminó**: la prueba de concepto funcionó de principio a fin, se presentó bien y se aprobó para pasar a implementación. Mi parte y la de mi equipo terminaron ahí. Implementarla quedó en manos de otros. A «¿está en producción?» la respuesta es: lo mío fue la prueba de concepto, se aprobó para implementarse y de ahí la tomaron otros.
- **Lo más difícil**: siempre es conectar los sistemas en producción de forma segura y eficiente, porque llegar a las fuentes para poder vigilarlas no es sencillo. En esta prueba los datos eran simulados, así que esa conexión le toca a la implementación.
- **Qué le faltaría para llegar a producción (propuesto, no hecho)**: comprobar que acierta la causa en una lista de fallas conocidas; revisar que use bien sus herramientas y se recupere si una falla; calificar si su razonamiento es fiel a los registros; provocar datos mal formados y caídas; poner permisos, un registro de lo que hace y límites; medir cuánto tiempo ahorra; y al final un piloto con un equipo.
- **Cómo crecería (propuesto, no hecho)**: un equipo central construye una vez la base común: el disparador, el agente, su memoria, su identidad y las herramientas básicas. Cada equipo la adapta a su proceso y a sus fallas de siempre, porque nadie conoce un proceso mejor que quien lo cuida. Un agente puede cuidar varios procesos pequeños, y uno con mucho volumen tiene el suyo.
- **¿Tiene memoria?**: la memoria entre una ronda y otra es parte de lo propuesto para crecer, no de la prueba de concepto. En la prueba, cada ronda empieza de los registros de la última hora.
- **Cuánto cuesta**: no doy montos. Lo que bajó el gasto fue el diseño: EMR y Redshift en su versión serverless y Airflow en un contenedor, para no pagar nada encendido sin uso.
- **Qué seguiría o qué haría distinto**: probarlo con muchas más fallas conocidas antes de confiar en él, y empezar pronto por el acceso seguro a las fuentes reales, que es lo más difícil.
- **Si el agente se equivoca**: no rompe nada, porque solo lee y avisa. La tarjeta trae la causa y la explicación para que una persona la revise antes de actuar.

## Herramientas
Amazon Bedrock AgentCore · Strands Agents · AWS Lambda · API Gateway · SNS · S3 · EMR Serverless · Redshift Serverless · Apache Airflow

## Ver también
- [[multi-agent-platform-on-aws|Plataforma multiagente en AWS]]
- [[lakehouse-analyst-agent|Agente Lakehouse Analyst]]
- [[app-testing-agent|Agente que prueba una app]]
- [[daily-cloud-cost-agent|Agente de costos diarios de la nube]]
- [[agent-for-soil-diagnosis|Agente para diagnóstico de suelos]]
- [[lost-order-alerts|Avisos de pedidos perdidos]]
- [[proposal-factory-with-ai-agents|Fábrica de propuestas con agentes]]
- [[homeowners-assembly-assistant|Asistente para asambleas de vecinos]]
