---
id: rag-for-complex-documents
tipo: proyecto
titulo: RAG para documentos complejos
resumen: Con imágenes, tablas y formatos difíciles
origen: pagina
---

# RAG para documentos complejos

## Qué es
Una empresa quería hacerle preguntas a sus propios documentos: PDF, Word, presentaciones, Excel y todo su Confluence. Construí en Databricks el pipeline que lee cada formato a su manera, lo limpia, lo ordena y lo convierte en vectores, para que un modelo de IA encuentre el párrafo correcto y conteste con él. Lo hice en EY.

## Ficha
- **Mercado**: Farmacéutica, documentos internos
- **Empresa**: Una farmacéutica global, en EY
- **Tipo de trabajo**: Pipeline construido y mostrado con un demo, 2024–2025
- **Mi papel**: Desarrollador, a cargo del código y la arquitectura de datos
- **Tamaño**: PDF, Word, presentaciones, Excel y todo Confluence
- **A quién le sirve**: Empresas con respuestas enterradas en láminas, PDF y páginas internas

## El reto
La empresa quería usar IA con sus propios documentos y tener el control total de cómo se preparaban. En 2024 eso era difícil: las tablas de un Word o un PDF, las imágenes y las láminas perdían el orden o el sentido al convertirlas en vectores. Era un desarrollo nuevo, sin una versión anterior.

## Qué hice
- Fui desarrollador, a cargo del código y de la arquitectura de datos.
- Construí el pipeline por módulos, para que cada tipo de documento use los que necesita.
- Escribí a la medida la lectura, la limpieza y los vectores, con Python y PySpark.
- Preparé todo el Confluence de la empresa, con metadatos para buscar más rápido.
- Probé la precisión con preguntas de las que ya se sabía la respuesta.

## Arquitectura, paso a paso
1. **Documentos de la empresa**
   - PDF: Texto, imágenes y tablas, a veces en la misma hoja. Sigue: Lee cada formato.
   - Word: Sus tablas fueron de lo más difícil de convertir en vectores. Sigue: Lee cada formato.
   - Presentaciones: Cada cuadro de texto está suelto, así que hay que reconstruir el orden. Sigue: Lee cada formato.
   - Excel: Un número solo se entiende con su renglón y su columna. Sigue: Lee cada formato.
   - Confluence: Toda la documentación interna de la empresa. Cada página viene en HTML. Sigue: Lee cada formato.
2. **Databricks Jobs**
   - Corre los módulos (Databricks Jobs): Arranca los módulos y cuida su orden. Sigue: Lee cada formato.
   - Une las piezas (LangChain): Es la librería que conecta todo en el código: los lectores, el corte, los vectores, la búsqueda y el modelo que contesta. Cada tipo de documento usa los módulos que necesita. Sigue: Lee cada formato.
   - Lee cada formato (Python · PySpark): Abre cada documento con el lector de su formato y manda cada parte a su módulo. Sigue: Texto de las imágenes, Conserva las tablas, Limpia el HTML.
   - Texto de las imágenes (OCR): Saca el texto de las imágenes, para que también se pueda encontrar lo que dicen. Sigue: Ordena el texto.
   - Conserva las tablas (Python · PySpark): Cada dato se queda con su renglón y su columna. Si no, una tabla se vuelve palabras sueltas. Sigue: Ordena el texto.
   - Limpia el HTML (Python · PySpark): Filtra los menús y las etiquetas de cada página de Confluence y deja solo el contenido. Sigue: Ordena el texto.
   - Ordena el texto (Python · PySpark): Junta las partes en el orden en que las leería una persona. Con oraciones desordenadas, el modelo no entiende el documento. Sigue: Parte y etiqueta.
   - Parte y etiqueta (Con metadatos): Parte el texto en párrafos y le agrega metadatos a cada uno, para buscar más rápido. Sigue: Hace los vectores.
   - Hace los vectores (Mistral · Llama): Un modelo convierte cada párrafo en una lista de números que representa su significado. Sigue: Párrafos limpios.
3. **Unity Catalog**
   - Párrafos limpios (Con metadatos): Cada párrafo se guarda con sus metadatos y su vector. El catálogo controla quién puede leer qué. Sigue: Encuentra el párrafo.
4. **Vector Search**
   - Encuentra el párrafo (Por significado): Compara la pregunta con todos los párrafos y devuelve los más parecidos en significado. Hoy Databricks lo llama AI Search. Sigue: Escribe la respuesta.
5. **Model endpoint**
   - Escribe la respuesta (Mistral · Llama): Recibe la pregunta y los párrafos encontrados, y contesta con ellos. Sigue: Pregunta y lee.
6. **Databricks Apps**
   - Pregunta y lee (Demo): Una pantalla para hacer preguntas y leer las respuestas. Se hizo para mostrar que el pipeline funcionaba. Sigue: Encuentra el párrafo.
7. **Pruebas de precisión**
   - Preguntas de prueba (Con respuesta conocida): Preguntas de las que ya se sabía cuál era la información correcta. Sigue: Mide la precisión.
   - Mide la precisión (Pruebas unitarias): Hace cada pregunta y revisa si la búsqueda trae la información correcta. Sigue: Encuentra el párrafo.

## En todo el sistema
- Todo corre en la misma plataforma (Databricks)
- Código hecho a la medida (Python · PySpark)
- Une los lectores, la búsqueda y el modelo (LangChain)

## Por qué está hecha así
Cada tipo de documento pasa por sus propios módulos antes de volverse vectores. Si el texto llega desordenado, la búsqueda no lo encuentra y el modelo no lo entiende.

## Qué se decidió y por qué
- **Un pipeline propio**: La empresa quería controlar cómo se leía cada documento y qué tan precisa era la búsqueda. Con código propio, cada paso se puede ver y cambiar.
- **Módulos separados**: Una página de Confluence y una lámina no necesitan los mismos pasos. Cada tipo de documento usa los módulos que necesita, y un formato nuevo no toca a los demás.
- **Metadatos junto a cada párrafo**: Reducen dónde buscar antes de comparar significados, y así contesta más rápido.

## Lo más difícil
Llegar a la precisión que se necesitaba. Los vectores se tuvieron que hacer a la medida, con Python y PySpark, hasta que la búsqueda encontrara el párrafo correcto para cada pregunta.

## Qué salió mal y cómo se resolvió
- **Las tablas y las imágenes de Word y PDF**: Cada una tiene su módulo: uno conserva los renglones y columnas de la tabla, y otro saca el texto de las imágenes con OCR.
- **Texto desordenado**: Los modelos de ese momento no entendían oraciones sueltas o desordenadas. El texto se ordena antes de partirlo.
- **Confluence venía en HTML**: El modelo lo podía leer, pero con demasiado ruido. Primero se filtra y se limpia, para que solo quede el contenido.

## Componentes
- **Databricks Jobs**: Corre los módulos que leen, limpian y parten los documentos.
- **Python · PySpark**: El código de cada módulo, hecho a la medida.
- **LangChain**: Une los lectores, el corte, los vectores, la búsqueda y el modelo.
- **OCR**: Saca el texto de las imágenes.
- **Unity Catalog**: Guarda los párrafos limpios con sus metadatos.
- **Vector Search**: Encuentra los párrafos más parecidos en significado a la pregunta.
- **Mistral · Llama**: Los modelos que hacían los vectores y escribían las respuestas.
- **Databricks Apps**: La pantalla para preguntar, hecha para el demo.

## Resultado
La empresa quedó con su propio pipeline para preparar documentos, con control de cada paso. Un demo mostró que funcionaba: alguien preguntaba, la búsqueda encontraba los párrafos y el modelo contestaba con ellos.

## Lo que aprendí
Ordenar el texto antes de convertirlo en vectores. Cuando las oraciones llegan desordenadas, el modelo no entiende lo que dice el documento.

## Qué hay que cuidar en cada formato
| Formato | Qué sale mal | Qué hay que conservar |
|---|---|---|
| PDF y Word | Las tablas se vuelven palabras sueltas y las imágenes se saltan | Texto, tabla e imagen, juntos |
| Presentaciones | Los cuadros de texto salen en cualquier orden | El orden en que los lee una persona |
| Excel | Un número se queda solo | Su renglón y su columna |
| Confluence | Es HTML: el contenido viene mezclado con menús y etiquetas | Solo el contenido |

## Dónde suele fallar un RAG
| Paso | La falla | Qué revisar primero |
|---|---|---|
| Lectura | Las oraciones llegaron desordenadas | El texto extraído |
| Corte | La idea quedó partida | El tamaño de cada parte |
| Búsqueda | El párrafo correcto no aparece | Lo encontrado, sin la IA |
| Respuesta | La IA agrega algo suyo | Si cada dato está en el texto |

## Más a fondo
- **Mi papel**: desarrollador, a cargo del código y de la arquitectura de datos. Trabajé con una Product Manager, un manager y otros desarrolladores, entre 2024 y 2025. Fue mi primer proyecto de IA.
- **Qué se construyó**: un pipeline de datos común, hecho por módulos, que se adapta a distintas formas de convertir documentos en vectores. Es la base con la que se arma un RAG en Databricks.
- **Por qué hacerlo a la medida**: la empresa quería tener el control total de cómo se preparaban sus documentos y de la precisión de la búsqueda. Con las herramientas de ese momento era difícil convertir bien en vectores un PDF, un Excel o una página HTML.
- **Cómo era antes**: era un desarrollo nuevo, para aprovechar las herramientas de IA que empezaban a salir. No reemplazó a otro sistema.
- **Qué documentos lee**: PDF, Word, presentaciones, Excel y todo el Confluence de la empresa.
- **Dónde corre**: todo está en Databricks. Los módulos corren con Databricks Jobs, los datos viven en Unity Catalog y la búsqueda es un endpoint de Vector Search, que hoy Databricks llama AI Search.
- **Para qué se usó LangChain**: para unir todas las piezas en el código: los lectores, el corte del texto, los vectores, la búsqueda y el modelo que contesta.
- **Cómo se tratan las imágenes**: un OCR saca el texto, para que también se pueda buscar.
- **Cómo se tratan las tablas**: cada dato se queda con su renglón y su columna. Las tablas de Word y PDF fueron uno de los retos más grandes.
- **Cómo se trata Confluence**: cada página es HTML. Los modelos lo entendían, pero había que filtrarlo y limpiarlo antes para dejar solo el contenido.
- **Cómo se tratan las presentaciones**: lo importante es ordenar el texto. Con oraciones sueltas o desordenadas, los modelos no entendían bien la información.
- **Para qué son los metadatos**: cada párrafo se guarda con datos que lo describen, para buscar más rápido.
- **Qué modelos se usaron**: Mistral y Llama, los dos para hacer los vectores y para contestar.
- **Cómo se pregunta**: un model endpoint se conecta con la búsqueda, recibe los párrafos encontrados y contesta con ellos.
- **Cómo se probó la precisión**: de varias maneras. Una fue con pruebas unitarias: preguntas de las que ya se sabía cuál era la información correcta, para revisar si la búsqueda la traía.
- **Lo más complicado**: lograr con Python y PySpark una vectorización a la medida que llegara a la precisión necesaria para las preguntas que se hacían.
- **Hasta dónde llegó**: el trabajo del equipo era el pipeline. Para mostrar que funcionaba el equipo hizo un demo con Databricks Apps, donde se podía preguntar y leer la respuesta.
- **Qué aprendí**: el reto mayor de un RAG es darle coherencia a los datos: limpiar, conservar el contexto y ordenar el texto antes de hacer los vectores.

## Herramientas
RAG · Databricks Jobs · Unity Catalog · Vector Search · Model endpoints · Databricks Apps · LangChain · Python · PySpark · OCR · Mistral · Llama

## Ver también
- [[more-ai-bible-assistant|Asistente bíblico Moré AI]]
- [[whatsapp-health-agent|Agente de salud en WhatsApp]]
- [[children-s-health-assistant|Asistente de salud infantil]]
- [[ai-search-review-for-education|Revisión de búsqueda con IA para educación]]
- [[air-waybills-to-customs|De guías aéreas a la aduana]]
- [[tender-reader|Lector de licitaciones]]
