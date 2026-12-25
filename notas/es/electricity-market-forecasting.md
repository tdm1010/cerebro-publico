---
id: electricity-market-forecasting
tipo: proyecto
titulo: Pronósticos para el mercado eléctrico
resumen: Modelos para planear con tiempo
origen: pagina
---

# Pronósticos para el mercado eléctrico

## Qué es
Las empresas del mercado eléctrico de México necesitan planear con tiempo. Construí los pronósticos de series de tiempo y los modelos econométricos que usaban, y cuidé las bases de datos que los alimentan. Lo hice en Bravos Energía.

## El reto
Las empresas del mercado eléctrico de México necesitan planear con tiempo, y para eso tienen que estimar lo que sigue.

## Qué hice
- Construí pronósticos de series de tiempo con regresores, que además usan datos externos que ayudan a explicar el resultado.
- Construí modelos estadísticos y econométricos para participantes del mercado.
- Automaticé tareas del sistema de información del mercado.
- Cuidé las bases de datos SQL que alimentan a los modelos.

## Arquitectura, paso a paso
1. Los datos del mercado eléctrico
2. Bases de datos los ordenan (SQL)
3. Dos tipos de modelo: Pronósticos con datos externos (Series de tiempo); Qué mueve al mercado (Econometría)
4. Las empresas planean con tiempo

## Por qué está hecha así
Un modelo estima lo que sigue y el otro explica por qué. Para planear hacen falta los dos.

## Componentes
- **Series de tiempo con regresores**: Buscan patrones en el pasado, con ayuda de datos externos.
- **Modelos econométricos**: Miden cómo una cosa mueve a otra.
- **Python**: Corre los modelos y las tareas automáticas.
- **Bases de datos SQL**: Guardan los datos del mercado en orden y listos para usarse.

## Resultado
Las empresas del mercado usaron los pronósticos para planear.

## Herramientas
Python · SQL · Time Series Forecasting · Econometrics

## Ver también
- [[real-time-credit-scoring|Scoring de crédito en tiempo real]]
- [[llm-evaluation-for-voice-ai|Evaluación de LLM para IA de voz]]
