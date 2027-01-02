# Cómo funciona

Esta es la parte de atrás de [mi página](https://tdm1010.github.io): cuatro agentes de IA que contestan desde un servidor pequeño. Aquí está qué pasa desde que alguien pregunta hasta que lee la respuesta.

La idea de fondo es una: **la IA redacta y el código decide**. Las cifras, los permisos, las dosis y las urgencias no se le dejan al modelo.

1. [El panorama](#1-el-panorama)
2. [Una pregunta al agente del portafolio](#2-una-pregunta-al-agente-del-portafolio)
3. [Cómo encuentra la información](#3-cómo-encuentra-la-información)
4. [Qué se revisa antes de que salga](#4-qué-se-revisa-antes-de-que-salga)
5. [Cómo recuerda la plática](#5-cómo-recuerda-la-plática)
6. [Las tres demos](#6-las-tres-demos)
7. [Qué se guarda y por cuánto tiempo](#7-qué-se-guarda-y-por-cuánto-tiempo)
8. [Cómo se cuida el gasto](#8-cómo-se-cuida-el-gasto)
9. [Cómo se publica un cambio](#9-cómo-se-publica-un-cambio)
10. [El mapa del código](#10-el-mapa-del-código)
11. [Cómo se mantienen estos diagramas](#11-cómo-se-mantienen-estos-diagramas)

## 1. El panorama

La página no sabe nada de IA: manda la pregunta y dibuja lo que regresa. El servidor junta lo que hace falta, habla con Claude, revisa la respuesta y la manda por partes.

<!-- diagrama: api/chat.js, api/estado.js, lib/modos.js, lib/agente.js, vercel.json | bc59054114 -->
```mermaid
flowchart TB
  accTitle: El panorama
  accDescr: Una persona pregunta en la página, la página pregunta a la función en Vercel, y la función usa las notas, las bases de muestra y Claude. Al final guarda la consulta sin nombre.
  persona(["Quien visita la página"])
  pagina["Página<br/>GitHub Pages y Vercel"]
  subgraph servidor["Este repositorio, en Vercel"]
    funcion["Función de IA<br/>api/chat.js"]
    notas[("Notas de mis proyectos")]
    bases[("Tres empresas inventadas<br/>SQLite")]
    salud[("Fichas de salud y catálogo")]
  end
  claude["Claude Haiku<br/>API de Anthropic"]
  consultas[("Consultas sin nombre<br/>Vercel Blob, 90 días")]
  style servidor fill:transparent,stroke:#888
  persona -->|"escribe"| pagina
  pagina -->|"pregunta"| funcion
  funcion -->|"respuesta por partes"| pagina
  funcion -->|"busca"| notas
  funcion -->|"consulta"| bases
  funcion -->|"busca"| salud
  funcion <-->|"conversa"| claude
  funcion -->|"anota al final"| consultas
```

El cerebro tiene hoy esto:

<!-- auto:conteo -->

| Qué | Cuánto |
| --- | --- |
| Notas en cada idioma | 104 |
| Proyectos | 52 |
| Enlaces entre notas | 515 |
| Dibujos y tablas que el agente puede pedir | 293 |
| Temas con su lista completa | 15 |

<!-- /auto -->

## 2. Una pregunta al agente del portafolio

El modelo piensa, pide lo que le falta y contesta. Cada parte de la respuesta sale en cuanto pasa la revisión, por eso el primer párrafo aparece antes de que termine el resto.

<!-- diagrama: api/chat.js, lib/agente.js, lib/motor.js, lib/contrato.js, lib/control.js | d795cc3bb2 -->
```mermaid
sequenceDiagram
  accTitle: Una pregunta al agente del portafolio
  accDescr: La función revisa origen y topes, junta las notas, conversa con Claude, revisa cada parte y la transmite. Al terminar anota la consulta sin nombre.
  autonumber
  actor V as Quien pregunta
  participant P as Página
  participant F as Función
  participant N as Notas
  participant C as Claude
  V->>P: ¿Qué tipos de agentes ha hecho?
  P->>F: Pregunta y apuntes firmados de la plática
  F->>F: ¿Viene de mi página? ¿Cabe en los topes?
  F->>N: Busca el tema y las notas que más se parecen
  N-->>F: Lista completa del tema y notas abiertas
  F->>C: Reglas, resumen de todos los proyectos, notas y pregunta
  opt Le falta algo
    C-->>F: Pide abrir una nota o buscar una palabra
    F->>N: La abre o la busca
    F->>C: Le da lo que encontró
  end
  loop Por cada párrafo, lista, tabla o dibujo
    C-->>F: Escribe una parte
    F->>F: La revisa contra las notas
    F-->>P: La manda si pasó
  end
  F-->>P: Apunte firmado para seguir la plática
  P-->>V: Texto, iconos y arquitectura
```

Si no quedó nada que mandar, se le pide una sola vez que la rehaga. El modelo nunca dibuja: dice «aquí va la arquitectura de tal proyecto» y la página la dibuja con sus propios datos. Si preguntan cómo funciona un proyecto y el modelo no pidió el dibujo, el código lo agrega.

Una pestaña abierta desde antes del 30 de diciembre de 2026 pregunta de una forma que ya no existe. A esa el código le contesta que recargue la página, sin llamar al modelo. Las de ahora se actualizan solas.

## 3. Cómo encuentra la información

Esto es un RAG (primero busca en mis notas y luego escribe con lo que encontró), pero sin base vectorial. Con este número de notas cabe algo mejor: el modelo siempre tiene a la vista un resumen de **todos** los proyectos, y aparte se le dan completas las notas que más vienen al caso.

<!-- diagrama: lib/agente.js, lib/buscar.js, agentes/portafolio/temas.json | 724eda4182 -->
```mermaid
flowchart TB
  accTitle: Cómo encuentra la información
  accDescr: La pregunta se busca de tres formas. Con eso se arma el mensaje para el modelo, que además siempre ve el resumen de todos los proyectos y puede pedir más.
  q["Pregunta"]
  q --> tema{"¿Pide una lista o comparar varios?"}
  tema -->|"sí"| lista["Lista completa del tema<br/>temas.json y herramientas de cada nota"]
  tema -->|"no"| parecidos["Hasta 20 proyectos que se parecen"]
  q --> palabras["Búsqueda por palabras<br/>BM25 y frases clave"]
  hilo["De qué venían hablando"] --> abiertas
  palabras --> abiertas["Hasta 5 notas completas"]
  siempre["Siempre a la vista:<br/>reglas, ejemplos, quién soy y resumen de todos los proyectos"] --> modelo
  lista --> modelo["Claude"]
  parecidos --> modelo
  abiertas --> modelo
  modelo -->|"si le falta: leer_notas"| mas["Abre otras notas"]
  modelo -->|"si le falta: buscar"| renglones["Renglones donde sale una palabra"]
  mas --> modelo
  renglones --> modelo
  modelo --> r["Respuesta"]
```

- **Las listas las decide el código.** Si preguntan por agentes, energía o Databricks, el código entrega la lista completa y su total. El modelo la agrupa y la redacta, pero no le toca recordarla.
- **Lo que siempre ve se guarda en caché.** Es la parte más larga del mensaje, y leerla de la caché cuesta la décima parte.
- **`leer_notas`** abre de una a cuatro notas. **`buscar`** encuentra en qué renglones sale una palabra.
- **¿Cuándo usaría vectores?** Cuando el resumen de todo ya no quepa en un mensaje, o cuando la gente pregunte con palabras que las notas no usan.

Las instrucciones del agente están en [`agentes/portafolio`](../agentes/portafolio/), en archivos cortos: quién es, qué puede afirmar, cómo habla y cómo se escribe una respuesta.

## 4. Qué se revisa antes de que salga

El revisor es código, no otra IA. No cuesta y no se le puede convencer.

<!-- diagrama: lib/verifica.js, lib/contrato.js | ea5559aae1 -->
```mermaid
flowchart TB
  accTitle: Qué se revisa antes de que salga
  accDescr: Cada parte pasa por seis preguntas. Lo que no cumple se quita, y lo demás se manda a la página.
  parte["Una parte de la respuesta"] --> existe{"¿El proyecto y el dibujo existen?"}
  existe -->|"no"| fuera["Se quita"]
  existe -->|"sí"| cifra{"¿Cada cifra está en las notas?"}
  cifra -->|"no"| frase["Se quita esa frase o ese renglón"]
  cifra -->|"sí"| prod{"¿Dice qué está en producción? ¿Su nota lo dice?"}
  prod -->|"no lo dice"| frase
  prod -->|"va bien"| resta{"¿Habla de lo que faltó sin que lo preguntaran?"}
  resta -->|"sí"| frase
  resta -->|"no"| privado{"¿Trae correos, teléfonos o enlaces?"}
  privado -->|"sí"| frase
  privado -->|"no"| forma["Se ajusta la forma: largo, guiones, emojis"]
  frase --> forma
  forma --> sale["Sale a la página"]
```

Lo que faltó es, por ejemplo, «no se construyó» o «no hay resultados». Si la frase dice algo más, se quita solo ese pedazo. Si alguien pregunta directo si algo está en producción, el agente contesta la verdad y en corto. Un diseño nunca sale como si estuviera en producción. Si la respuesta empieza con un «No.» a secas, se quita, porque la nota casi nunca lo dice. Las preguntas sugeridas que invitan a hablar de lo que falta tampoco salen.

Tampoco pasa una cuenta de cuántos proyectos están en uso, porque ninguna nota la trae, ni una frase que hable de las notas («las notas no dicen…»). Una lista de proyectos no lleva el dibujo de uno solo, y una pregunta que ya se hizo en la plática no se vuelve a sugerir.

En una lista, las cifras de cada renglón y el «en producción» se comparan con la nota de **su** proyecto. Así no se le pega a uno el resultado de otro.

## 5. Cómo recuerda la plática

No hay cuentas ni sesiones. El navegador guarda un apunte corto de cada respuesta, firmado por el servidor.

<!-- diagrama: lib/pase.js | 091cb4f1d5 -->
```mermaid
sequenceDiagram
  accTitle: Cómo recuerda la plática
  accDescr: El servidor firma un apunte de cada respuesta, el navegador lo guarda y lo devuelve con la siguiente pregunta. Si la firma no coincide, el apunte se ignora.
  participant P as Navegador
  participant F as Función
  F-->>P: Respuesta, apunte y firma
  P->>P: Los guarda en este equipo
  P->>F: Siguiente pregunta con sus apuntes
  F->>F: ¿La firma coincide?
  alt Coincide
    F->>F: Sigue el hilo
  else Alguien lo cambió
    F->>F: Ignora ese apunte
  end
```

La firma evita que alguien invente lo que el agente «dijo antes» para hacerlo decir otra cosa.

## 6. Las tres demos

Las empresas, los pacientes y las ventas son inventados. Lo que hacen los agentes es real.

### Lakehouse Analyst

Contesta preguntas de negocio sobre una base de datos, solo con lo que el puesto de cada quien puede ver.

<!-- diagrama: lib/analista.js, lib/datos.js, lib/lector.js, lib/esquema.js, lib/etiquetas.js | 7d5df4a020 -->
```mermaid
flowchart TB
  accTitle: Lakehouse Analyst
  accDescr: El modelo mira las tablas y escribe SQL. El código rechaza lo que no sea lectura, un proceso aparte lo corre y la base niega las columnas sin permiso. Las cifras se comparan con las filas antes de contestar.
  q["Pregunta y puesto"] --> ia["Claude"]
  ia -->|"ver_tabla"| cols["Columnas y cuáles son confidenciales"]
  cols --> ia
  ia -->|"consultar"| sql{"¿Es una sola lectura y suma bien?"}
  sql -->|"no"| ia
  sql -->|"sí"| base[("Base, en un proceso aparte")]
  base -->|"filas, o columna negada"| ia
  ia --> rev{"¿Cada cifra sale de las filas?"}
  rev -->|"no: una vez más"| ia
  rev -->|"sí"| res["Respuesta, tabla, gráfica y SQL"]
```

- **`ver_tabla`** dice qué columnas hay. **`consultar`** corre un `SELECT` y trae hasta 200 filas.
- El permiso se aplica en la base. Aunque el modelo pida una columna reservada, la base la niega.
- La tabla que se ve sale de la consulta, no del texto del modelo.

### Dra. Alba

Orienta sobre malestares y productos de una farmacia inventada. No diagnostica ni da dosis.

<!-- diagrama: lib/alba.js, lib/salud.js, lib/urgencias.js, agentes/alba.md | becc7e6a1a -->
```mermaid
flowchart TB
  accTitle: Dra. Alba
  accDescr: Una urgencia se reconoce en código y se contesta sin IA. Si no lo es, el modelo busca en fichas, catálogo y sucursales, y un revisor quita dosis, diagnósticos y productos que chocan con la persona.
  m["Mensaje"] --> urg{"¿Es una urgencia?<br/>Lo decide el código"}
  urg -->|"sí"| ayuda["Texto ya aprobado y llamar al 911"]
  urg -->|"no"| ia["Claude"]
  ia <-->|"buscar_conocimiento"| fichas[("MedlinePlus y NIDDK")]
  ia <-->|"buscar_en_catalogo"| cat[("Catálogo, ya sin lo que choca con la persona")]
  ia <-->|"buscar_sucursales"| suc[("Sucursales")]
  ia -->|"anotar_datos"| datos["Edad, alergias, embarazo"]
  datos --> cat
  ia -->|"emergencia"| ayuda
  ia --> rev{"¿Trae dosis, diagnóstico o un producto que choca?"}
  rev -->|"sí: se rehace o se quita"| ia
  rev -->|"no"| res["Respuesta"]
```

- **`buscar_conocimiento`** lee fuentes públicas. **`buscar_en_catalogo`** quita lo que no le conviene a esa persona antes de que el modelo lo vea.
- **`buscar_sucursales`** da la más cercana. **`anotar_datos`** recuerda lo que la persona dijo de sí misma. **`emergencia`** detiene todo y manda el mensaje de ayuda.

### Moré AI

Es la demo de mi app de estudio bíblico.

<!-- diagrama: lib/modos.js, lib/urgencias.js, lib/more.txt | 995760ab9d -->
```mermaid
flowchart TB
  accTitle: Moré AI
  accDescr: Una crisis recibe siempre la misma ayuda, sin IA. En lo demás, el modelo escribe la explicación y solo dice qué versículos citar. El texto bíblico lo pone la página.
  q["Pregunta"] --> crisis{"¿Habla de hacerse daño?"}
  crisis -->|"sí"| linea["Texto aprobado con la Línea de la Vida"]
  crisis -->|"no"| ia["Claude explica y dice qué versículos citar"]
  ia --> pag["La página pone el texto de la Reina-Valera 1909"]
```

El modelo no escribe versículos de memoria, así que no puede inventar uno.

## 7. Qué se guarda y por cuánto tiempo

Reviso qué se pregunta para corregir respuestas y saber qué interesa. La página lo avisa.

<!-- diagrama: lib/registro.js, api/limpia.js, vercel.json, herramientas/consultas.js | 4cd87e4bd2 -->
```mermaid
flowchart TB
  accTitle: Qué se guarda y por cuánto tiempo
  accDescr: A la pregunta se le quitan correos, teléfonos y nombres. Del portafolio se guarda pregunta y resumen, del analista la pregunta, y de las otras dos demos solo que hubo una consulta. Todo se borra a los 90 días.
  fin["Terminó la respuesta"] --> cual{"¿De qué agente?"}
  cual -->|"Portafolio"| a["Pregunta y resumen de la respuesta"]
  cual -->|"Analista"| b["Solo la pregunta"]
  cual -->|"Dra. Alba y Moré AI"| c["Solo que hubo una.<br/>Nunca el texto"]
  a --> limpia["A la pregunta se le quitan correos, teléfonos y nombres"]
  b --> limpia
  limpia --> blob[("Almacén privado")]
  c --> blob
  blob -->|"las leo con consultas.js"| yo(["Yo"])
  blob -->|"cada día, limpia.js"| borra["Se borra lo de más de 90 días"]
```

No se guarda la dirección de quien pregunta ni nada que una dos preguntas de la misma persona. Si el almacén falla, la respuesta llega igual.

## 8. Cómo se cuida el gasto

Hay varios frenos, del más rápido al que nunca se salta.

<!-- diagrama: lib/control.js, lib/motor.js, api/chat.js | a112869468 -->
```mermaid
flowchart TB
  accTitle: Cómo se cuida el gasto
  accDescr: Una pregunta pasa por el cortafuegos, el origen, los topes por persona y de todos, el límite por respuesta y al final el tope de dinero del mes.
  q["Pregunta"] --> w["Cortafuegos por conexión"] --> o["Solo desde mi página"] --> t["Topes por persona y de todos juntos"] --> r["Límite de tokens por respuesta"] --> d["Tope de dinero del mes"]
  d -->|"si se acaba"| g["La página sigue con respuestas ya escritas"]
```

Estos son los números de hoy, tomados de [`agentes/control.json`](../agentes/control.json):

<!-- auto:topes -->

| Agente | Modelo | Cuánto piensa | Vueltas | Por minuto | Por día | Tokens por día |
| --- | --- | --- | --- | --- | --- | --- |
| Portafolio | `claude-haiku-5-5` | `low` | 3 | 8 | 50 | 400,000 |
| Lakehouse Analyst | `claude-haiku-5-5` | `medium` | 8 | 8 | 40 | 600,000 |
| Dra. Alba | `claude-haiku-5-5` | `medium` | 7 | 10 | 50 | 600,000 |
| Moré AI | `claude-haiku-5-5` | `medium` | 1 | 6 | 30 | 300,000 |

Todos los visitantes juntos: 160 preguntas por hora y 600 por día.

<!-- /auto -->

## 9. Cómo se publica un cambio

<!-- diagrama: herramientas/subir.sh, herramientas/indice.js, package.json | 132bad975a -->
```mermaid
flowchart TB
  accTitle: Cómo se publica un cambio
  accDescr: Al subir un cambio corren las pruebas, que incluyen la revisión de estos diagramas. Si algo falla no se publica. Si pasa, se guarda en GitHub y se despliega en Vercel.
  c["Cambio en notas, instrucciones o código"] --> s["subir.sh"] --> p{"¿Pasan las pruebas y los diagramas?"}
  p -->|"no"| alto["No se publica"]
  p -->|"sí"| g["GitHub"] --> v["Vercel arma el índice y publica"] --> e["Preguntas reales con evaluacion/corre.js"]
```

Las pruebas no gastan. La evaluación hace preguntas de verdad, cuesta centavos y sus consultas no se guardan.

## 10. El mapa del código

Este mapa lo dibuja un programa a partir de los archivos. Cada flecha va de un archivo al que usa.

<!-- auto:mapa -->

```mermaid
flowchart LR
  accTitle: Mapa del código
  accDescr: Los archivos del servidor en cuatro grupos. Cada flecha va de un archivo al que usa.
  subgraph g0["Puertas de entrada"]
    api_chat_js["chat.js"]
    api_estado_js["estado.js"]
    api_limpia_js["limpia.js"]
  end
  style g0 fill:transparent,stroke:#888
  subgraph g1["Los agentes"]
    lib_agente_js["agente.js"]
    lib_modos_js["modos.js"]
    lib_analista_js["analista.js"]
    lib_alba_js["alba.js"]
  end
  style g1 fill:transparent,stroke:#888
  subgraph g2["Lo que comparten"]
    lib_motor_js["motor.js"]
    lib_control_js["control.js"]
    lib_pase_js["pase.js"]
    lib_registro_js["registro.js"]
    lib_contrato_js["contrato.js"]
    lib_verifica_js["verifica.js"]
  end
  style g2 fill:transparent,stroke:#888
  subgraph g3["Dónde buscan"]
    lib_buscar_js["buscar.js"]
    lib_datos_js["datos.js"]
    lib_lector_js["lector.js"]
    lib_esquema_js["esquema.js"]
    lib_etiquetas_js["etiquetas.js"]
    lib_salud_js["salud.js"]
    lib_urgencias_js["urgencias.js"]
  end
  style g3 fill:transparent,stroke:#888
  api_chat_js --> lib_modos_js
  api_chat_js --> lib_agente_js
  api_chat_js --> lib_motor_js
  api_chat_js --> lib_control_js
  api_chat_js --> lib_registro_js
  api_estado_js --> lib_datos_js
  api_limpia_js --> lib_registro_js
  lib_agente_js --> lib_buscar_js
  lib_agente_js --> lib_contrato_js
  lib_agente_js --> lib_verifica_js
  lib_agente_js --> lib_pase_js
  lib_alba_js --> lib_salud_js
  lib_alba_js --> lib_buscar_js
  lib_alba_js --> lib_urgencias_js
  lib_alba_js --> lib_verifica_js
  lib_analista_js --> lib_datos_js
  lib_analista_js --> lib_esquema_js
  lib_analista_js --> lib_etiquetas_js
  lib_analista_js --> lib_verifica_js
  lib_analista_js --> lib_buscar_js
  lib_datos_js --> lib_esquema_js
  lib_datos_js --> lib_lector_js
  lib_lector_js --> lib_esquema_js
  lib_modos_js --> lib_esquema_js
  lib_modos_js --> lib_analista_js
  lib_modos_js --> lib_alba_js
  lib_modos_js --> lib_urgencias_js
  lib_motor_js --> lib_modos_js
  lib_motor_js --> lib_control_js
  lib_registro_js --> lib_pase_js
  lib_salud_js --> lib_buscar_js
  lib_urgencias_js --> lib_buscar_js
```

<!-- /auto -->

<!-- auto:archivos -->

| Archivo | Qué hace |
| --- | --- |
| [`api/chat.js`](../api/chat.js) | La entrada de los cuatro agentes. Revisa de dónde viene la pregunta y si cabe en el tope, y contesta en pedacitos. |
| [`api/estado.js`](../api/estado.js) | Dice si los datos corren y si hay llave. No llama a la IA, así que no gasta. |
| [`api/limpia.js`](../api/limpia.js) | Una vez al día, Vercel llama aquí (vercel.json, crons) y se borran las consultas de más de 90 días. Solo borra lo vencido: llamarla de más no hace daño. |
| [`lib/agente.js`](../lib/agente.js) | El agente del portafolio. Junta en cada pregunta lo que la IA necesita, como capas. |
| [`lib/modos.js`](../lib/modos.js) | Qué sabe hacer cada conversación: sus instrucciones, sus herramientas y lo que se revisa antes de contestar. |
| [`lib/analista.js`](../lib/analista.js) | El analista: tres empresas inventadas, SQL de verdad y permisos en los datos. Sus instrucciones están en agentes/analista.md. |
| [`lib/alba.js`](../lib/alba.js) | La Dra. Alba: fichas de salud, catálogo y sucursales de una farmacia inventada. Sus instrucciones están en agentes/alba.md. |
| [`lib/motor.js`](../lib/motor.js) | El ciclo con Claude, el mismo para los cuatro agentes: piensa, usa una herramienta, lee el resultado y contesta. La llave se queda en el servidor. |
| [`lib/control.js`](../lib/control.js) | Lo que cada agente puede gastar. Los números viven en agentes/control.json; aquí se cuentan. |
| [`lib/pase.js`](../lib/pase.js) | La memoria de una plática, sin usuarios ni base de datos. |
| [`lib/registro.js`](../lib/registro.js) | Qué pregunta la gente y qué se le contestó, para revisar y mejorar las respuestas. La página lo dice. Va a un almacén privado, por 90 días. |
| [`lib/contrato.js`](../lib/contrato.js) | El contrato de una respuesta. La IA escribe texto normal y, si ayuda, una pieza con @ (agentes/portafolio/4-respuesta.md). |
| [`lib/verifica.js`](../lib/verifica.js) | El revisor. Corre en el servidor, no en la IA, y no gasta. Ninguna pieza llega a la pantalla sin pasar por aquí. |
| [`lib/buscar.js`](../lib/buscar.js) | Búsqueda de notas por palabras (BM25), igual para el cerebro y para las fichas de salud. Sin servicios de por medio. |
| [`lib/datos.js`](../lib/datos.js) | Lo que el analista puede hacer con los datos: ver una tabla y consultar. Cada consulta tiene tiempo máximo. |
| [`lib/lector.js`](../lib/lector.js) | Proceso aparte que corre las consultas. Solo lee, y la propia base niega las columnas que el puesto no puede ver. |
| [`lib/esquema.js`](../lib/esquema.js) | Las tres empresas inventadas del Lakehouse: tablas, columnas y quién puede ver cada una. |
| [`lib/etiquetas.js`](../lib/etiquetas.js) | Las bases guardan claves («credit_card», «Electronics»). La persona ve palabras de su idioma. |
| [`lib/salud.js`](../lib/salud.js) | Las tres búsquedas de la Dra. Alba: fichas, catálogo y sucursales. El catálogo tiene productos reales con su nombre genérico; la farmacia y las sucursales son inventadas. |
| [`lib/urgencias.js`](../lib/urgencias.js) | Las urgencias se deciden aquí, en código, antes de que la IA lea el mensaje. La página trae una copia (herramientas/muestra.js) y usa las mismas reglas. |

<!-- /auto -->

## 11. Cómo se mantienen estos diagramas

Un diagrama viejo es peor que no tener ninguno. Por eso las pruebas también los revisan:

- **El mapa, los topes y los conteos se escriben solos** con `node herramientas/documenta.js`.
- **Cada diagrama hecho a mano dice de qué archivos habla.** Si uno de esos archivos cambia, las pruebas fallan y el servidor no se publica hasta que alguien lea el diagrama.
- **Un archivo o una herramienta nueva sin explicar** también detiene la publicación.

Para darlos por revisados, después de leerlos: `node herramientas/documenta.js --visto`.
