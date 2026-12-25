# Mi cerebro público

[English](README.en.md) · [Abrir la página](https://tdm1010.github.io)

De aquí contesta mi página personal. Son notas de texto unidas por enlaces, tres demos con datos inventados y una función pequeña que habla con Claude.

## Qué hay

| Carpeta | Qué es |
|---|---|
| `notas/es`, `notas/en` | Mis proyectos, arquitecturas, aprendizajes y aptitudes. Se abren con Obsidian o con cualquier editor. |
| `salud/fichas.txt` | Fichas escritas con mis palabras a partir de fuentes públicas (MedlinePlus, CDC, NIDDK), con su enlace. |
| `herramientas/empresas.js` | Crea tres empresas inventadas: tienda en línea, cadena de farmacias y clínica de estudios. |
| `lib/`, `api/chat.js` | Lo que sabe hacer la IA, con sus reglas, y la función que la conecta. |
| `guardadas/` | Preguntas ya contestadas y revisadas, para cuando no hay IA. |

## Cómo contesta

1. **Sobre mí.** El código busca las notas que más se parecen a la pregunta y Claude contesta con ellas. Si no está en las notas, lo dice.
2. **Lakehouse Analyst.** Claude revisa las tablas y escribe el SQL. La base lo corre y niega las columnas que tu puesto no puede ver. La tabla sale directo de la consulta.
3. **Dra. Alba.** Busca en fichas de salud, en un catálogo y en sucursales inventadas. El catálogo quita lo que choca con las alergias o la edad, y una revisión en código detiene cualquier dosis.
4. **Moré AI.** Escribe la explicación y solo dice qué versículos citar. El texto lo pone la página desde la Reina-Valera 1909.

## Ponerlo a correr

Necesita Node 24.

| Comando | Para qué |
|---|---|
| `npm install` | Instala el SDK de Anthropic, lo único que usa |
| `npm run datos` | Crea las tres bases en `datos/` |
| `npm run cerebro` | Junta las notas en un índice |
| `npm run prueba` | Corre las pruebas |
| `node herramientas/guarda.js` | Comprueba las preguntas guardadas contra los datos |

En Vercel se conecta el repo y se agrega `ANTHROPIC_API_KEY`. Con `ANTHROPIC_API_KEY_RESPALDO`, de otro espacio con su propio tope, sigue contestando con un modelo más barato cuando la primera llega al suyo. Opcionales: `MODELO`, `ORIGENES` (qué páginas pueden usarla), `POR_MINUTO`, `POR_PERSONA`, `POR_HORA` y `POR_DIA`.

## Candados contra abuso

Solo contesta a mi página, solo sobre estos cuatro temas y con mensajes cortos. Hay topes por persona, por hora, por día y por pregunta, un límite por dirección en el cortafuegos de Vercel y, al final, un tope de gasto mensual en la cuenta de Anthropic: al llegar, la IA descansa y la página sigue con sus respuestas guardadas.

## Privacidad

No hay clientes, documentos internos ni datos de personas. Las empresas, los pacientes, los productos y las sucursales son inventados. El código no guarda ni registra lo que se escribe; el mensaje se manda a Anthropic para poder contestarlo.
