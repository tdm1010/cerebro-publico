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
1. Conversaciones reales
2. Una copia del motor real
3. Dos rondas: Cinco modelos, 40 conversaciones (Amazon Bedrock); Dos finalistas, 700 conversaciones
4. Costo, velocidad y calidad, lado a lado
5. Una decisión con números (54 % más barato)

## Por qué está hecha así
La prueba corre sobre una copia del motor real: lo que se mide es lo que pasaría de verdad.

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

## Herramientas
Amazon Bedrock

## Ver también
- [[real-time-credit-scoring|Scoring de crédito en tiempo real]]
- [[electricity-market-forecasting|Pronósticos para el mercado eléctrico]]
