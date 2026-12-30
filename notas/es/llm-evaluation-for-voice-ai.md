---
id: llm-evaluation-for-voice-ai
tipo: proyecto
titulo: Evaluación de LLM para IA de voz
resumen: Más barato y casi el doble de rápido
origen: pagina
---

# Evaluación de LLM para IA de voz

## Qué es
Una empresa de IA de voz quería gastar menos sin perder calidad. Probamos cinco modelos y corrimos los dos finalistas en 700 conversaciones reales. La empresa recibió las dos caras, costo y calidad, para poder decidir. Fechas: 2026.

## Ficha
- **Mercado**: IA de voz
- **Empresa**: Una empresa de IA de voz
- **Tipo de trabajo**: Prueba terminada y entregada
- **Mi papel**: Diseñé la prueba y lideré al equipo
- **Tamaño**: 700 conversaciones reales, calificadas con 11 criterios
- **A quién le sirve**: Quien quiere un modelo de IA más barato sin adivinar qué se pierde

## El reto
Una empresa de IA de voz quería gastar menos en el modelo que revisa las conversaciones de su asistente, sin perder calidad.

## Qué hice
- Diseñé la prueba y lideré al equipo.
- Hicimos una copia del motor real, para medir lo que pasaría de verdad.
- Quitamos el cambio automático a otro modelo cuando algo falla, así cada resultado es del modelo que se está midiendo.
- Probamos cinco modelos con 40 conversaciones y después los dos finalistas con 700 reales.
- También reportamos lo que el ganador hacía peor.

## Arquitectura, paso a paso
1. **La muestra**
   - Conversaciones reales (700 al azar): Tomadas al azar y siempre las mismas, para poder repetir la prueba. Sigue: Una copia del producto.
2. **El espejo**
   - Una copia del producto (Mismo código, mismos prompts): Antes de comparar modelos, revisamos que la copia calificara como el original. Sigue: El actual, Los candidatos, El techo de calidad.
3. **Cinco modelos**
   - El actual (GPT-4o mini): Es la referencia: contra él se miden costo, velocidad y calidad. Sigue: Etiquetas a ciegas.
   - Los candidatos (Nova Micro · Lite · Pro): Los tres tamaños, para saber qué compra cada centavo de más. Sigue: Etiquetas a ciegas.
   - El techo de calidad (Claude Sonnet): Para saber cuánta calidad se deja de comprar con uno más barato. Sigue: Aciertos y fallas, por separado.
4. **La medición**
   - Etiquetas a ciegas (Sin saber qué modelo): Otra IA marcó la respuesta correcta sin saber quién había contestado. Es un límite de la prueba, y así se dijo. Sigue: Aciertos y fallas, por separado.
   - Aciertos y fallas, por separado (F1 por clase): Un solo promedio escondía que el modelo barato detectaba menos errores. Sigue: Costo, velocidad y calidad.
5. **La decisión**
   - Costo, velocidad y calidad (Nova Lite): 54 % más barato a precio de lista y casi el doble de rápido, pero detecta menos errores. Recomendamos probarlo en paralelo antes de cambiar.

## Por qué está hecha así
Primero 40 conversaciones para los cinco modelos y luego 700 para los finalistas: solo se gasta donde hay duda.

## Qué se decidió y por qué
- **Una copia del producto real**: Con su código y sus prompts. Probar el modelo solo dice poco de cómo le irá en el producto.
- **Dos rondas**: 40 conversaciones para los cinco y 700 para los finalistas: solo se gasta donde hay duda.
- **Medir aciertos y fallas por separado**: Un solo promedio escondía que el modelo más barato detectaba menos errores.

## Qué salió mal y cómo se resolvió
- **Los tiempos salían inflados**: El límite de peticiones a la vez se aplicaba en el lugar equivocado. Se corrigió y se volvió a medir.
- **El producto cambiaba de modelo sin avisar**: Tras tres fallas saltaba a otro. En la prueba se apagó, y lo reportamos.
- **La primera cifra de ahorro era muy optimista**: Incluía el consumo de otro producto. La corregimos antes de entregar.

## Componentes
- **Copia del motor**: Repite el trabajo real sin tocar lo que está en uso.
- **Amazon Bedrock**: Da acceso a los cinco modelos que se compararon.
- **Conversaciones de prueba**: Las mismas para cada modelo, así la comparación es justa.
- **Tabla de resultados**: Costo, velocidad y calidad, lado a lado.

## Resultado
El ganador costó 54 % menos y tardó 7.8 segundos en lugar de 13.9. Como detectó menos errores, recomendamos correrlo en paralelo con el actual antes de cambiar.

## Números
- **−54%** costo
- **7.8 s** en lugar de 13.9
- **700** conversaciones reales
- **108 / 130** fallas reales que encontraron el ganador y el actual, de 263
- **11** criterios por conversación, 5 de ellos críticos
- **93–95%** de coincidencia entre etiquetas dobles

## Lo que aprendí
Las pruebas chicas esconden diferencias grandes.

## El modelo actual y el ganador
| Medida | GPT-4o mini | Nova Lite |
|---|---|---|
| Fallas reales detectadas, de 263 | 130 | 108 |
| Aciertos en los 11 criterios | 78 % | 87 % |
| Aciertos en los 5 criterios críticos | 89 % | 88 % |
| De 100 alarmas, cuántas eran ciertas | 48 | 42 |
| Tiempo del 5 % más lento | 17.1 s o más | 11.2 s o más |
| Respuestas con formato equivocado | Ninguna | Ninguna |

## Cuánto cuesta cada modelo en comparación
| Modelo | Costo por conversación | ¿Pasó a las 700? |
|---|---|---|
| GPT-4o mini, el actual | 1×, la referencia | Sí, para comparar |
| Nova Micro | 0.25× | Sí |
| Nova Lite | 0.46× | Sí |
| Nova Pro | 5.8× | No, por costo |
| Claude Sonnet 4.6 | 28× | No, por costo |

## Más a fondo
- **Por qué dos rondas**: la primera, chica y barata, descarta. La segunda, grande, decide entre los que quedan. Con 40 conversaciones la diferencia de calidad no se veía; con 700, sí.
- **El cambio que más importó**: quitar el salto automático a otro modelo cuando algo fallaba. Con él, un resultado podía ser de un modelo que no se estaba midiendo.
- **Qué se comparó**: costo, tiempo de respuesta, si respeta el formato y qué tan bien detecta los errores del asistente.
- **El límite de la prueba**: las etiquetas de lo correcto las puso otra IA, así que la recomendación fue que una persona revise una parte.
- **Qué haría distinto**: que una persona revise esas etiquetas y tener los accesos y los datos antes de arrancar.
- **Cómo engaña una muestra chica**: Con las primeras 40 conversaciones, los modelos baratos parecían iguales o mejores que el actual para encontrar fallas. Con 200, la probabilidad de que el ganador cumpliera el límite acordado era de 38 %. Con 700 bajó a 3 %. La diferencia ya estaba, pero en 40 conversaciones hay pocas fallas.
- **La regla se acordó antes de medir**: Un modelo nuevo podía perder dos puntos como máximo en los criterios críticos. El ganador perdió 0.6 al reconocer lo que el asistente hizo bien, y ahí pasó. Al reconocer lo que hizo mal perdió 7.3 puntos y no pasó. El informe dice que la meta se cumplió a medias.
- **Dónde estaba la diferencia**: No estaba repartida en todo. Casi toda venía de un criterio: si el asistente maneja bien las repeticiones. En los demás criterios críticos los tres modelos quedaron parecidos, y a todos se les escapaban muchas fallas. Por eso se recomendó escribir una definición más clara de qué es una repetición.
- **Primero se revisó la copia**: Antes de comparar modelos, la copia calificó 40 conversaciones que el producto real ya había calificado. Procesó las 40, y en 36 la calificación quedó a menos de 10 puntos de 100. Sin esa revisión, una diferencia podía venir de la copia y no del modelo.
- **Qué tanto confiar en las etiquetas**: Ochenta conversaciones se etiquetaron dos veces, por separado, y las etiquetas coincidieron entre 93 % y 95 % de las veces. Eso muestra que son consistentes, no que una persona estaría de acuerdo. Por eso el informe recomienda, antes que nada, que una persona revise una parte.
- **Qué se recomendó después**: No cambiar el modelo de inmediato. Primero, correr al ganador en paralelo con el actual, sin que los clientes lo noten, y comparar. También que una persona revise parte de las etiquetas, y medir aparte otros usos: un modelo que sirve para una tarea puede no servir para otra.

## Herramientas
Amazon Bedrock

## Ver también
- [[real-time-credit-scoring|Scoring de crédito en tiempo real]]
- [[electricity-market-forecasting|Pronósticos para el mercado eléctrico]]
- [[credit-risk-models-for-solar-energy|Modelos de riesgo de crédito para energía solar]]
- [[audio-transcription-on-gpu|Transcripción de audio en GPU]]
- [[collections-score|Score de cobranza]]
- [[activity-sensor-for-diabetes|Sensor de actividad para diabetes]]
