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

## El reto
Los documentos tenían imágenes, tablas y formatos difíciles de convertir en vectores. Un RAG tradicional, hecho para texto corrido, perdía buena parte de lo que decían.

## Qué hice
- Construí la forma de leer cada formato, porque una lámina no se lee como una hoja de cálculo.
- Partí el contenido en párrafos y convertí cada uno en un vector: una lista de números que representa su significado.
- Uní la búsqueda con un modelo de IA que escribe la respuesta con lo que se encontró.

## Arquitectura, paso a paso
1. Cada formato se lee a su manera: PDF; Presentaciones; Hojas de cálculo; Páginas web
2. Se parte y se convierte en vectores (Databricks)
3. Encuentra los párrafos correctos (Búsqueda vectorial)
4. La IA escribe la respuesta con ellos (LangChain)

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

## Herramientas
RAG · Databricks · LangChain

## Ver también
- [[more-ai-bible-assistant|Asistente bíblico Moré AI]]
- [[whatsapp-health-agent|Agente de salud en WhatsApp]]
