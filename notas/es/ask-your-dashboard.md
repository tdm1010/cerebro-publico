---
id: ask-your-dashboard
tipo: proyecto
titulo: Pregúntale a tu tablero
resumen: Cada cliente pregunta con sus palabras y ve solo lo suyo
claves: ask, pregunta, preguntale, dashboard, tablero, embedded, embebido, incrustado, quicksight, amazon, q, natural, language, lenguaje, natural, row, level, security, seguridad, por, fila, voice, analytics, analitica, de, voz, self, service, autoservicio, customers
origen: pagina
---

# Pregúntale a tu tablero

## Qué es
Una empresa de analítica de voz quería que sus clientes preguntaran por sus datos con sus propias palabras, sin salir de su aplicación. Lideré el proyecto para juntar el tablero y las preguntas, con cada cliente separado de los demás. Fechas: 2025 – 2026.

## El reto
Sin esto, cada pregunta nueva terminaba en un tablero nuevo. Y con muchos clientes en la misma aplicación, ninguno debe ver los datos de otro.

## Qué hice
- Lideré el proyecto.
- Planeamos un diccionario con los nombres, los sinónimos y el contexto del negocio.
- Pusimos la separación entre clientes en los datos, fila por fila.
- Fijamos el orden: primero una aplicación de prueba y después la de la empresa.

## Arquitectura, paso a paso
1. **Los datos**
   - Datos ya preparados (QuickSight): Limpios y ordenados antes de que alguien pregunte. Sigue: Cada cliente, sus filas.
   - Cada cliente, sus filas (Seguridad por fila): El límite está en los datos. Vale para el tablero y para las preguntas. Sigue: Cómo habla el negocio.
2. **El lenguaje**
   - Cómo habla el negocio (Amazon Q): Nombres, sinónimos y contexto, para entender una pregunta escrita por una persona. Sigue: Abre la vista correcta.
3. **El acceso**
   - Abre la vista correcta (AWS IAM + scripts): Los scripts crean el acceso de cada persona y generan su vista. Sigue: Tablero y preguntas.
4. **La aplicación**
   - Tablero y preguntas (QuickSight integrado): Dentro de la aplicación de la empresa, sin ir a otra herramienta. Sigue: El cliente pregunta.
   - El cliente pregunta: Con sus palabras, sin saber cómo se guardan los datos.

## Por qué está hecha así
Si la separación estuviera en la pantalla, una pregunta bien hecha podría rodearla. En los datos, el límite es el mismo se pregunte lo que se pregunte.

## Qué se decidió y por qué
- **La separación, en los datos**: Cada fila dice de quién es. Así el límite es el mismo para el tablero y para las preguntas.
- **Enseñar el vocabulario antes de preguntar**: La herramienta recibe nombres, sinónimos y contexto, porque los clientes no hablan como una base de datos.
- **Primero en una aplicación de prueba**: Se planeó probarlo ahí antes de llevarlo a la aplicación de la empresa.

## Qué salió mal y cómo se resolvió
- **No se podía subir un archivo de fuera y preguntar sobre él**: Era un límite de la herramienta. Las preguntas se quedaron sobre los datos ya preparados.
- **Que un cliente vea datos de otro**: La seguridad por fila fue parte del diseño desde los datos, y no algo agregado en la pantalla.

## Resultado
El proyecto se cerró de manera formal. No tengo medido cuánto se usó, así que no doy una cifra.

## Lo que aprendí
Para que una herramienta entienda la pregunta, primero hay que enseñarle cómo habla el negocio.

## Herramientas
Amazon QuickSight · Amazon Q · AWS IAM

## Ver también
- [[finops-dashboards-on-aws|Tableros de FinOps en AWS]]
- [[e-commerce-data-lake|Data lake de e-commerce]]
- [[pharmacy-data-platform|Plataforma de datos para farmacias]]
- [[sales-data-warehouse|Data warehouse de ventas]]
- [[sales-counter-copilot|Copiloto del mostrador]]
