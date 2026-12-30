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

## Ficha
- **Mercado**: Analítica de voz
- **Empresa**: Una empresa que analiza llamadas para otras empresas
- **Tipo de trabajo**: Proyecto cerrado de manera formal
- **Mi papel**: Lideré el proyecto
- **Tamaño**: Tres fases planeadas y dos aplicaciones: una de prueba y la de la empresa
- **A quién le sirve**: Cualquier empresa de software a la que sus clientes le piden siempre un reporte más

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
- **No se podía subir un archivo de fuera y preguntar sobre él**: Era un límite de la herramienta. Por eso las preguntas trabajan sobre datos ya preparados, con el vocabulario del negocio.
- **Que un cliente vea datos de otro**: La seguridad por fila fue parte del diseño desde los datos, y no algo agregado en la pantalla.

## Resultado
El proyecto se cerró de manera formal, con la separación entre clientes puesta en los datos, fila por fila.

## Números
- **3** fases planeadas
- **2** aplicaciones: primero la de prueba y después la de la empresa

## Lo que aprendí
Para que una herramienta entienda la pregunta, primero hay que enseñarle cómo habla el negocio.

## Tres fases, una pregunta cada una
| Fase | Qué se hace | Pregunta que responde |
|---|---|---|
| 1. Integrar | Programas de acceso y una aplicación de prueba | ¿Se abre dentro de otra aplicación? |
| 2. Datos | Revisar los datos y agregar contexto del negocio | ¿Cada usuario ve solo sus filas? |
| 3. Pruebas finales | Hacer preguntas sobre datos con contexto | ¿Contesta bien y a buen tiempo? |

## Qué se puede preguntar y qué no
| Lo que quiere el cliente | ¿Entraba? | Detalle |
|---|---|---|
| Preguntar con sus palabras | Sí | Sobre datos ya preparados |
| Recibir una gráfica como respuesta | Sí | Se crea con la pregunta |
| Que lo guíen para explorar más | Sí | Con preguntas sugeridas |
| Subir su archivo y preguntar | No | Es un límite de la herramienta |
| Que se limpien datos desordenados | No | Preparar los datos quedaba fuera del proyecto |

## Más a fondo
- **Una pregunta, paso a paso**: Así se planeó. Un cliente entra a la aplicación que ya usa. Por detrás, un programa confirma quién es y pide una vista solo para él. Escribe una pregunta. La herramienta busca las palabras en el vocabulario del negocio, lee solo las filas de ese cliente y contesta con una gráfica.
- **Por qué primero una aplicación de prueba**: Integrar un tablero junta dos tipos de problema: el acceso y los datos. En una aplicación vacía, si la vista no abre, la falla está en el acceso. Cuando eso ya funciona, un error posterior viene de los datos o del vocabulario. Así no se busca en el lugar equivocado.
- **Cómo se probaría la separación**: El plan de pruebas estaba escrito por usuario. La misma pregunta se hace con cuentas distintas, y cada una debe recibir solo sus filas. Ver el tablero no basta, porque una pregunta escrita puede pedir algo que ninguna gráfica muestra. Hay que probar los dos caminos.
- **Lo que se olvida: costo y usuarios**: El trabajo también incluyó un programa que calcula cuánto cuesta la herramienta y otro para quitar usuarios. El cliente no los ve. Pero cuando mucha gente entra desde otra aplicación, alguien tiene que saber cuánto se gasta y quién ya no necesita acceso.
- **El paso siguiente: límites por cliente**: El paso siguiente que se recomendó es poner límites por cliente: cuántas preguntas, cuánto espacio y cuántos tableros puede usar cada uno. Es una decisión de negocio tanto como técnica. Sin límites, un solo cliente muy activo puede gastarse lo que comparten todos.

## Herramientas
Amazon QuickSight · Amazon Q · AWS IAM

## Ver también
- [[finops-dashboards-on-aws|Tableros de FinOps en AWS]]
- [[e-commerce-data-lake|Data lake de e-commerce]]
- [[pharmacy-data-platform|Plataforma de datos para farmacias]]
- [[sales-data-warehouse|Data warehouse de ventas]]
- [[sales-counter-copilot|Copiloto del mostrador]]
