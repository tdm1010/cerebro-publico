# Mi cerebro público

[English](README.en.md) · [Abrir la página](https://tdm1010.github.io) · [LinkedIn](https://www.linkedin.com/in/tomas-diaz-mancilla/) · [Mi perfil de GitHub](https://github.com/tdm1010)

De aquí contesta mi página personal. Son notas de texto unidas por enlaces, tres demos con datos inventados y una función pequeña que habla con Claude.

## Qué hay

| Carpeta | Qué es |
|---|---|
| `notas/es`, `notas/en` | Mis proyectos, arquitecturas, aprendizajes y aptitudes. Se abren con Obsidian o con cualquier editor. |
| `detalles/` | Lo técnico de cada proyecto que en la página no cabe. `herramientas/importar.js` lo suma a su nota. |
| `salud/fuentes.json` | Los textos completos de 222 páginas de salud de MedlinePlus (Biblioteca Nacional de Medicina de EE. UU.) y NIDDK, en español. Son de dominio público; se actualizan con `herramientas/fuentes.js`. |
| `salud/fichas.txt` | Fichas escritas con mis palabras a partir de fuentes públicas (MedlinePlus, CDC, NIDDK), con su enlace. |
| `salud/medicinas.json` | De dónde salen los avisos de cada medicina del catálogo: su etiqueta oficial en openFDA (FDA de EE. UU., dominio público) o, si allá no se vende, en CIMA (AEMPS de España). Se actualiza con `herramientas/medicinas.js`, que también avisa si a un producto le falta un cuidado. |
| `datos/*.db` | Tres empresas de muestra: tienda en línea, cadena de farmacias y clínica de estudios. Los productos, medicinas y equipos son conocidos; las ventas, clientes, pacientes y precios los inventó un programa con una semilla fija. |
| `docs/` | [Cómo funciona](docs/como-funciona.md), con sus diagramas. |
| `agentes/` | Las instrucciones de cada agente y el tablero con su modelo y sus topes. |
| `lib/`, `api/` | Lo que sabe hacer la IA, con sus reglas, y la función que la conecta. |
| `guardadas/` | Preguntas ya contestadas y revisadas, para cuando no hay IA. |

## Cómo contesta

<!-- diagrama: api/chat.js, lib/modos.js, vercel.json | 740c548538 -->
```mermaid
flowchart LR
  accTitle: Mi cerebro público
  accDescr: La página manda la pregunta a la función en Vercel. La función busca en las notas y los datos, conversa con Claude, revisa la respuesta y la regresa por partes.
  p["Mi página"] -->|"pregunta"| f["Función de IA"]
  f -->|"respuesta por partes"| p
  f -->|"busca y consulta"| d[("Notas, bases de muestra<br/>y fuentes de salud")]
  f <-->|"conversa"| c["Claude"]
  f --> r["Revisor en código:<br/>cifras, permisos y dosis"]
  r --> f
```

La explicación completa, con un diagrama por cada parte, está en **[Cómo funciona](docs/como-funciona.md)**. En corto:

1. **Sobre mí.** El agente siempre tiene a la vista un resumen de todos mis proyectos y abre completas las notas que más vienen al caso. El código compara cada cifra y cada proyecto con las notas antes de que salga. Lo que no está en las notas no se inventa.
2. **Lakehouse Analyst.** Claude revisa las tablas y escribe el SQL. La base lo corre y niega las columnas que tu puesto no puede ver. La tabla sale directo de la consulta.
3. **Dra. Alba.** Busca en fichas de salud y en los textos completos de fuentes oficiales, en un catálogo de 96 productos reales de venta libre, con su nombre genérico, y en sucursales inventadas. El catálogo quita lo que choca con las alergias, la edad o las enfermedades, y una revisión en código detiene cualquier dosis.
4. **Moré AI.** Escribe la explicación y solo dice qué versículos citar. El texto lo pone la página desde la Reina-Valera 1909.

## Ponerlo a correr

Necesita Node 24.

| Comando | Para qué |
|---|---|
| `npm install` | Instala el SDK de Anthropic y el del almacén de Vercel |
| `npm run cerebro` | Junta las notas en un índice |
| `npm run prueba` | Corre las pruebas |
| `node herramientas/documenta.js` | Pone al día los diagramas y dice cuáles revisar |
| `node herramientas/guarda.js` | Comprueba las preguntas guardadas contra los datos |

En Vercel se conecta el repo y se agrega `ANTHROPIC_API_KEY`. Con `ANTHROPIC_API_KEY_RESPALDO`, de otro espacio con su propio tope, sigue contestando cuando la primera llega al suyo. `ORIGENES` dice qué páginas pueden usarla. Para guardar las consultas se conecta un almacén de Vercel Blob y se pone `REGISTRO=1`. El modelo y los topes no son variables: están en `agentes/control.json`.

## Candados contra abuso

Solo contesta a mi página, solo sobre estos cuatro temas y con mensajes cortos. Hay topes por persona, por hora, por día y por pregunta, un límite por dirección en el cortafuegos de Vercel y, al final, un tope de gasto mensual en la cuenta de Anthropic: al llegar, la IA descansa y la página sigue con sus respuestas guardadas.

## Privacidad

No hay clientes, documentos internos ni datos de personas. Las empresas, los clientes, los pacientes, las sucursales y todas las cifras son inventados. Las marcas conocidas solo dan contexto: sus números no son reales y no hay relación con ellas. Los textos de salud son cortesía de MedlinePlus, de la Biblioteca Nacional de Medicina, y del NIDDK; los avisos de las medicinas salen de openFDA y de CIMA (AEMPS), consultados el 25 de diciembre de 2026. Ninguno avala esta página.

El mensaje se manda a Anthropic para poder contestarlo. Las preguntas al agente y al analista se guardan 90 días en un almacén privado, sin nombre ni dirección, para corregir y mejorar las respuestas; del agente se guarda también un resumen de lo que contestó. De la Dra. Alba y de Moré AI nunca se guarda el texto. Detalle en [Qué se guarda](docs/como-funciona.md#7-qué-se-guarda-y-por-cuánto-tiempo).
