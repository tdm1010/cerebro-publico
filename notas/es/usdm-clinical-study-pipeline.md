---
id: usdm-clinical-study-pipeline
tipo: proyecto
titulo: Pipeline de estudios clínicos USDM
resumen: Estudios clínicos en un solo modelo estándar
origen: pagina
---

# Pipeline de estudios clínicos USDM

## Qué es
Los datos de cada estudio clínico vivían en archivos PDF y en tablas que no seguían ningún estándar. Diseñé el modelo nuevo, basado en USDM, y el proceso diario que lo llena: lee las dos fuentes, aplica las reglas y entrega cada estudio listo para compartirse. Lo hice en EY.

## Ficha
- **Mercado**: Farmacéutica, investigación clínica
- **Empresa**: Una farmacéutica, en EY
- **Tipo de trabajo**: Construido, en producción
- **Mi papel**: Llevé el mapeo, diseñé la arquitectura y construí el proceso
- **Tamaño**: Más de 100 tablas y 1,000 variables en el estándar
- **A quién le sirve**: Organizaciones que necesitan compartir datos complejos con otros

## El reto
Una empresa con muchos estudios clínicos recibía sus datos de un servicio externo y los guardaba en tablas propias. Esas tablas no tenían documentación ni seguían un estándar de la industria, y una parte de la información solo estaba en PDF. Compartir un estudio pedía explicar primero cómo leerlo.

## Qué hice
- Llevé el mapeo durante meses, junto con una persona del negocio: de dónde sale cada dato del estándar y qué regla le toca.
- Diseñé un simulador que mostraba los archivos y las tablas que íbamos a obtener, antes de construir el proceso final.
- Diseñé la arquitectura de datos y el modelo nuevo, basado en USDM.
- Construí el proceso diario: lee, transforma, revisa y entrega cada estudio.
- Lo llevé a producción con Jenkins, con sus permisos y librerías.

## Arquitectura, paso a paso
1. **Despliegue**
   - Instala cada versión (Jenkins): Arma cada versión del trabajo con sus variables de entrada, sus librerías y los permisos que necesita sobre S3 y Redshift. Sigue: Proceso nuevo.
2. **Servicio externo**
   - Entrega los estudios (API): Un servicio fuera de la empresa entregaba los datos de cada estudio, y sus cambios, con su propia estructura. Sigue: Proceso anterior.
3. **Apache Airflow**
   - Proceso nuevo (Corre cada día): Arranca el trabajo en EMR y cuida el orden: elegir, leer, construir, revisar y entregar. Sigue: Elige los estudios.
   - Proceso anterior (Pide datos a la API): Le pide los datos al servicio externo y llena las tablas anteriores. De ahí lee el proceso nuevo. Sigue: Modelo anterior.
4. **Tablas de apoyo**
   - Tablas de control (Estudios, calendario y corridas): Guardan la lista de estudios, el calendario y el registro de cada corrida. Así no se reconstruye todo cada vez. Sigue: Elige los estudios.
   - Códigos oficiales (CDISC): Tablas de consulta que convierten un país, una visita o un tipo de medicamento en su código del estándar. Sigue: Construye cada entidad.
5. **Amazon S3**
   - Los PDF del estudio (Documentos): Los documentos que describen cada estudio para personas. Una parte de la información solo está aquí. Sigue: Lee cada PDF.
   - Un archivo para compartir (JSON de USDM): El estudio completo en el formato estándar, para que otro sistema lo lea.
6. **Amazon EMR**
   - Elige los estudios (Python): Consulta las tablas de control para saber qué estudios tocan en esta corrida. Sigue: Lee cada PDF.
   - Lee cada PDF (Librerías de PDF de Python): Encuentra la sección que necesita y convierte las tablas del documento en datos. Sigue: Construye cada entidad.
   - Construye cada entidad (Un constructor por entidad): Junta lo que salió del PDF con el modelo anterior. Cada constructor sabe de dónde salen sus datos, qué reglas le tocan y qué código oficial necesita. Sigue: Revisa los datos.
   - Revisa los datos (Reglas de calidad): Comprueba que los datos sean consistentes y cumplan las reglas del negocio. Si falta un dato, se queda vacío y se reporta. Sigue: Entrega el estudio.
   - Entrega el estudio (Archivo y tablas): Escribe el mismo estudio en dos lugares: un archivo en S3 para compartirlo y las tablas del modelo nuevo en Redshift para consultarlo. Sigue: Un archivo para compartir, Modelo nuevo de USDM.
7. **Amazon Redshift**
   - Modelo anterior (Tablas sin el estándar): Las tablas que llena el proceso anterior. No tenían documentación ni seguían el estándar, pero ahí estaban los datos. Sigue: Construye cada entidad.
   - Modelo nuevo de USDM (Más de 100 tablas): El modelo nuevo, basado por completo en el estándar. Se llena con el anterior y con los PDF.

## En todo el sistema
- Cada corrida deja un registro (Tablas de control)
- Un estudio nuevo no pide código nuevo

## Por qué está hecha así
El estándar está organizado por entidades, y el proceso también. Cada entidad tiene su constructor: si cambia una regla, se cambia una parte y no todo el proceso.

## Qué se decidió y por qué
- **Un modelo nuevo, y no un parche al anterior**: Las tablas anteriores no se pensaron alrededor de un estándar. El modelo nuevo sigue USDM desde el inicio y del anterior solo toma los datos.
- **Simular antes de construir**: Con un modelo tan grande, es difícil acordar algo que nadie puede ver. El simulador producía archivos JSON y tablas en Excel, y sobre eso se revisaban las reglas.
- **Un constructor por entidad**: Cada parte del estándar tiene sus reglas y sus versiones. Se puede corregir y probar sin tocar las demás.
- **Procesar solo lo que toca**: Una tabla maestra dice qué estudios se están manejando. Sin ella, cada corrida tendría que construir o actualizar todo.
- **Dos entregas con el mismo contenido**: El archivo JSON sirve para compartir con otros sistemas. Las tablas sirven para consultar.

## Lo más difícil
Entender el modelo. USDM tiene más de 100 tablas y más de 1,000 variables, y yo no venía del mundo de los estudios clínicos. También fue la primera vez que vi un modelo de instancias: la misma tabla puede guardar el país de un estudio, la dirección de una organización o el lugar de una visita. Tuve que dejar de pensar en tablas y empezar a pensar en qué representa cada renglón.

## Qué salió mal y cómo se resolvió
- **Las tablas anteriores no tenían documentación**: Fuimos campo por campo, con una persona del negocio, hasta saber qué significaba cada uno y qué lugar le tocaba en el estándar.
- **La misma idea venía escrita de muchas formas**: Un estudio puede correr en un país, una región o todo el mundo, y cada uno tiene su código oficial. Armé tablas de consulta que traducen cada valor: lugares, visitas, grupos, condiciones y tipos de medicamento.
- **Las reglas cambiaban en el camino**: El mapeo tomó meses y cada revisión movía algo. Diseñé un control de versiones de los cambios, para saber siempre qué regla estaba vigente.

## Componentes
- **Apache Airflow**: Arranca el proceso todos los días y cuida el orden.
- **Amazon EMR**: Donde corre todo el trabajo: leer, construir, revisar y entregar.
- **CDISC USDM**: El estándar de la industria que describe un estudio clínico como datos.
- **Python**: Lee los PDF, aplica las reglas y construye cada entidad.
- **Amazon S3**: Guarda los PDF que entran y los archivos JSON que salen.
- **Amazon Redshift**: Tiene las tablas anteriores y el modelo nuevo.
- **Jenkins**: Instala cada versión con sus ajustes y permisos.

## Resultado
Los estudios ahora viven en un solo modelo estándar que se actualiza solo. Se pueden compartir dentro y fuera de la empresa, y quien los recibe puede entender la información completa.

## Lo que aprendí
Acordaría desde el primer día una sola forma de escribir el mapeo. El nuestro empezó en Excel, pasó a Markdown y terminó como código con versiones. El código debió llegar antes.

## De un documento a datos que lee un sistema
| Para… | Con un documento | Con USDM |
|---|---|---|
| Compartirlo | Mandar un archivo y volver a capturarlo | El otro sistema lo lee |
| Comparar dos estudios | Leer los dos, lado a lado | Comparar el mismo campo en los dos |
| Sumar un estudio nuevo | Empezar de cero | Correr el mismo proceso |
| Saber qué falta | Alguien tiene que notarlo | El proceso lo reporta |

## Una tabla, varios significados
| El renglón describe… | Qué dice | Para qué se usa |
|---|---|---|
| Un estudio | País, región o todo el mundo | Saber dónde se realiza |
| Una organización | Su dirección | Saber quién participa |
| Una visita | El lugar | Saber a dónde va cada persona |

## Cómo evolucionó el mapeo
| Etapa | Para qué sirvió | Qué le faltaba |
|---|---|---|
| Excel | Acordar las reglas con el negocio | Seguir los cambios |
| Markdown | Escribir cada regla con su razón | Comprobar que la regla funcionaba |
| Simulador en código | Ver el resultado de cada regla | Correr solo todos los días |
| Proceso diario | Aplicar las mismas reglas a cada estudio | Nada: así quedó |

## Qué describe el estándar
| Parte del estudio | En palabras simples |
|---|---|
| Brazos | Los grupos que reciben cada tratamiento |
| Visitas | Cuándo va cada persona al centro |
| Actividades | Qué se hace en cada visita |
| Criterios | Quién puede participar y quién no |
| Objetivos | Qué quiere contestar el estudio |

## Más a fondo
- **Qué es USDM**: el Unified Study Definitions Model, de CDISC. Describe el diseño de un estudio clínico (grupos, visitas, actividades, criterios para participar y objetivos) como datos y no como un documento, para que los sistemas lo lean solos. Nació de la iniciativa Digital Data Flow, de CDISC y TransCelerate, y su versión 4.0 incluye los elementos del protocolo de ICH M11.
- **Mi papel**: llevé el mapeo durante meses con una persona del negocio, que ayudaba a decidir qué significaba cada dato. El diseño de la arquitectura, el simulador, el proceso y su despliegue fueron míos.
- **Cómo era antes**: un servicio externo entregaba los datos de los estudios por API, con su propia estructura. Un proceso los guardaba en tablas propias de la empresa, sin documentación y sin seguir un estándar. Otra parte de la información solo estaba en los PDF.
- **El mapeo**: para cada dato del estándar había que contestar tres preguntas: de dónde sale, qué regla lo transforma y qué código oficial le toca. Empezó en Excel, pasó a Markdown y terminó como código, con versiones por entidad.
- **El simulador**: un programa que aplicaba las reglas acordadas hasta ese momento y producía ejemplos de los archivos JSON y de las tablas, en Excel. Sirvió para que el negocio revisara resultados y no descripciones. De ahí salió la forma del proceso final.
- **Dónde corre cada cosa**: Airflow dirige y Amazon EMR ejecuta. En EMR corre todo el trabajo: elegir los estudios, leer los PDF, construir cada entidad, revisar y entregar. En S3 están los PDF y los archivos JSON. En Redshift están el modelo anterior y el modelo nuevo de USDM.
- **Los dos procesos de Airflow**: el anterior ya existía, le pide los datos al servicio externo y llena las tablas anteriores de Redshift. El nuevo es el que diseñé: lee ese modelo anterior y los PDF, y construye el modelo nuevo.
- **Una corrida, paso a paso**: Airflow arranca el trabajo en EMR cada día. Las tablas de control dicen qué estudios tocan. El proceso lee las tablas anteriores en Redshift y los PDF en S3. Cada constructor arma su entidad con sus reglas y sus códigos. Después se revisa la calidad, y se entregan el archivo JSON en S3 y las tablas del modelo nuevo en Redshift.
- **Cómo lee los PDF**: con librerías de Python para PDF, sin un servicio especial. Busca en cada documento la sección que necesita, toma el texto y las tablas, y convierte esas tablas en datos con estructura. De ahí pasan al constructor que los usa.
- **Un modelo de instancias**: en un modelo común, cada tabla habla de una cosa. Aquí una misma tabla de lugares puede guardar dónde se realiza un estudio, la dirección de una organización o el lugar de una visita. Cada renglón es una instancia, y hay que saber a qué pertenece para leerlo bien.
- **Los códigos oficiales**: el estándar no acepta cualquier texto. Un país, una región, una visita, un cambio al protocolo o un tipo de medicamento tienen su código, y los códigos también cambian de versión. Por eso hay tablas de consulta que traducen cada valor.
- **Un ejemplo inventado**: un dato dice «México y Canadá» y otro dice «mundial». El primero se convierte en dos países, cada uno con su código. El segundo es un alcance global, con otro código. Si los dos se guardaran como texto, otro sistema no podría compararlos.
- **Qué hace si falta un dato**: lo deja vacío y lo reporta a quien puede llenarlo. En datos clínicos, un valor inventado es peor que uno que falta.
- **Las tablas de control**: una lista maestra dice qué estudios se están manejando, otra guarda el calendario y otras registran cómo fue cada corrida. Así no se reconstruye todo cada vez y se puede saber qué pasó en un día en particular.
- **¿Está en producción?**: sí. Corre todos los días.
- **Cómo se instala**: Jenkins arma cada versión con sus variables de entrada, sus librerías y los permisos que necesita sobre S3 y Redshift.
- **Por qué un modelo nuevo**: adaptar las tablas anteriores habría conservado su estructura, que no estaba pensada para compartirse. El modelo nuevo toma de ellas los datos y sigue el estándar en todo lo demás.
- **Por qué importa**: la definición de un estudio se puede compartir y reutilizar sin explicar primero cómo leerla, y dos estudios se pueden comparar campo por campo.
- **Qué haría distinto**: un mapeo más claro desde el inicio, con un solo formato y versiones desde el primer día.

## Herramientas
CDISC USDM · Apache Airflow · Python · AWS · Amazon EMR · Amazon S3 · Amazon Redshift · Jenkins

## Ver también
- [[smart-meter-lakehouse|Lakehouse de medidores inteligentes]]
- [[global-financial-lakehouse|Lakehouse financiero global]]
- [[contact-center-data-platform|Plataforma de datos para contact center]]
- [[electricity-market-data-automation|Automatización de datos del mercado eléctrico]]
- [[one-version-of-the-truth|Una sola versión de la verdad]]
