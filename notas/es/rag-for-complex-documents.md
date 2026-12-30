---
id: rag-for-complex-documents
tipo: proyecto
titulo: RAG para documentos complejos
resumen: Con imágenes, tablas y formatos difíciles
origen: pagina
---

# RAG para documentos complejos

## Qué es
Los documentos tenían imágenes, tablas y formatos que un RAG tradicional no resolvía bien. Construí soluciones de IA que leen cada formato a su manera, encuentran los párrafos correctos y escriben la respuesta con ellos. Lo hice en EY.

## Ficha
- **Mercado**: Conocimiento interno
- **Empresa**: En EY
- **Hasta dónde llegó**: Construido
- **Mi papel**: Construí el proceso de IA
- **Tamaño**: 4 formatos de documento
- **A quién le sirve**: Empresas con respuestas enterradas en láminas, PDF y hojas de cálculo

## El reto
Los documentos tenían imágenes, tablas y formatos difíciles de convertir en vectores. Un RAG tradicional, hecho para texto corrido, perdía buena parte de lo que decían.

## Qué hice
- Construí la forma de leer cada formato, porque una lámina no se lee como una hoja de cálculo.
- Partí el contenido en párrafos y convertí cada uno en un vector: una lista de números que representa su significado.
- Uní la búsqueda con un modelo de IA que escribe la respuesta con lo que se encontró.

## Arquitectura, paso a paso
1. **Los documentos**
   - PDF: Texto, imágenes y tablas, a veces en la misma hoja. Sigue: Cada formato, a su manera.
   - Presentaciones: Una lámina no se lee como texto corrido: también importa dónde está cada cosa. Sigue: Cada formato, a su manera.
   - Hojas de cálculo: Un número solo se entiende con su renglón y su columna. Sigue: Cada formato, a su manera.
   - Páginas web: Se separa el contenido de los menús y lo demás. Sigue: Cada formato, a su manera.
2. **Preparación**
   - Cada formato, a su manera (Un lector por formato): Antes de partir nada, cada formato se lee con sus propias reglas. Sigue: Parte y convierte en vectores.
   - Parte y convierte en vectores (Databricks): Cada párrafo se vuelve una lista de números que representa su significado. Sigue: Los párrafos correctos.
3. **Búsqueda**
   - Los párrafos correctos (Búsqueda vectorial): Encuentra los más parecidos en significado a la pregunta. Sigue: Escribe con lo que encontró.
4. **Respuesta**
   - Escribe con lo que encontró (LangChain): Une la búsqueda con el modelo de IA, que contesta con esos párrafos.

## Por qué está hecha así
Un RAG tradicional trata todo como texto corrido. Aquí cada formato se lee primero a su manera, porque las imágenes y las tablas también dicen algo.

## Componentes
- **Un lector por formato**: Para PDF, presentaciones, hojas de cálculo y páginas web.
- **Databricks**: Procesa los documentos y los deja listos.
- **Búsqueda vectorial**: Encuentra los párrafos más parecidos en significado a la pregunta.
- **LangChain**: Une la búsqueda con el modelo de IA.
- **Modelo de lenguaje**: Escribe la respuesta con esos párrafos.

## Resultado
Respuestas que salen de los documentos de la propia empresa, incluso de los que un RAG tradicional no leía bien.

## Qué se pierde en cada formato
| Formato | Qué pierde un RAG tradicional | Qué hay que conservar |
|---|---|---|
| PDF | Imágenes y tablas de la hoja | Texto, imagen y tabla, juntos |
| Presentación | Dónde está cada cosa | El orden y la posición |
| Hoja de cálculo | De qué es cada número | Su renglón y su columna |
| Página web | Contenido mezclado con menús | Solo el contenido |

## Dónde suele fallar un RAG
| Paso | La falla | Qué revisar primero |
|---|---|---|
| Lectura | La tabla llegó como palabras sueltas | El texto extraído |
| Corte | La idea quedó partida | El tamaño de cada parte |
| Búsqueda | El párrafo correcto no aparece | Lo encontrado, sin la IA |
| Respuesta | La IA agrega algo suyo | Si cada dato está en el texto |

## Herramientas
RAG · Databricks · LangChain

## Ver también
- [[more-ai-bible-assistant|Asistente bíblico Moré AI]]
- [[whatsapp-health-agent|Agente de salud en WhatsApp]]
- [[children-s-health-assistant|Asistente de salud infantil]]
- [[ai-search-review-for-education|Revisión de búsqueda con IA para educación]]
- [[air-waybills-to-customs|De guías aéreas a la aduana]]
- [[tender-reader|Lector de licitaciones]]
