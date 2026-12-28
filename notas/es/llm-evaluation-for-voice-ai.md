---
id: llm-evaluation-for-voice-ai
tipo: proyecto
titulo: Evaluación de LLM para IA de voz
resumen: Más barato y casi el doble de rápido
origen: pagina
---

# Evaluación de LLM para IA de voz

## Qué es
Una empresa de IA de voz quería gastar menos sin perder calidad. Probamos cinco modelos y corrimos los dos finalistas en 700 conversaciones reales. A cambio, el ganador detectó menos errores, y así lo reportamos. Fechas: 2026.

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
El ganador costó 54 % menos y tardó 7.8 segundos en lugar de 13.9. A cambio, detectó menos errores, y se lo dijimos al cliente.

## Números
- **−54%** costo
- **7.8 s** en lugar de 13.9
- **700** conversaciones reales

## Lo que aprendí
Las pruebas chicas esconden diferencias grandes.

## Más a fondo
- **Por qué dos rondas**: la primera, chica y barata, descarta. La segunda, grande, decide entre los que quedan. Con 40 conversaciones la diferencia de calidad no se veía; con 700, sí.
- **El cambio que más importó**: quitar el salto automático a otro modelo cuando algo fallaba. Con él, un resultado podía ser de un modelo que no se estaba midiendo.
- **Qué se comparó**: costo, tiempo de respuesta, si respeta el formato y qué tan bien detecta los errores del asistente.
- **El límite de la prueba**: las etiquetas de lo correcto las puso otra IA.
- **Qué haría distinto**: que una persona revise esas etiquetas y tener los accesos y los datos antes de arrancar.

## Herramientas
Amazon Bedrock

## Ver también
- [[real-time-credit-scoring|Scoring de crédito en tiempo real]]
- [[electricity-market-forecasting|Pronósticos para el mercado eléctrico]]
- [[credit-risk-models-for-solar-energy|Modelos de riesgo de crédito para energía solar]]
- [[audio-transcription-on-gpu|Transcripción de audio en GPU]]
- [[collections-score|Score de cobranza]]
- [[activity-sensor-for-diabetes|Sensor de actividad para diabetes]]
