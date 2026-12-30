---
id: electricity-market-forecasting
tipo: proyecto
titulo: Pronósticos para el mercado eléctrico
resumen: Para ver venir un riesgo financiero
origen: pagina
---

# Pronósticos para el mercado eléctrico

## Qué es
Las empresas del mercado eléctrico de México deben mantener un indicador de seguridad financiera dentro de su límite. Construí los pronósticos y los modelos econométricos que avisaban a tiempo si se iba a pasar. Lo hice en Bravos Energía.

## Ficha
- **Mercado**: Energía, mercado mayorista
- **Empresa**: Bravos Energía, para empresas del mercado eléctrico
- **Hasta dónde llegó**: Construido entre 2020 y 2021
- **Mi papel**: Construí los pronósticos y los modelos
- **A quién le sirve**: Empresas con un límite que no pueden pasar

## El reto
En el mercado eléctrico de México, cada empresa debe mantener un indicador de seguridad financiera dentro de su límite. Si se pasa, tiene que actuar rápido.

## Qué hice
- Construí pronósticos de series de tiempo con regresores, que además usan datos externos que ayudan a explicar el resultado.
- Construí modelos estadísticos y econométricos para participantes del mercado.
- Automaticé tareas del sistema de información del mercado.
- Cuidé las bases de datos SQL que alimentan a los modelos.

## Arquitectura, paso a paso
1. **Lo que ya se sabe**
   - El mercado (Precios y asignaciones): Los publica cada día el sistema de información del mercado. Sigue: Todo en un lugar.
   - Cada empresa (Contratos y estados de cuenta): Lo que ya se debe no se pronostica: se sabe. Sigue: Todo en un lugar.
2. **Base**
   - Todo en un lugar (SQL Server): Con su historia, que es de lo que aprende un pronóstico. Sigue: El pasado y sus causas.
3. **Modelos**
   - El pasado y sus causas (Python + R): Series de tiempo que también miran precios y contratos, no solo su propia historia. Sigue: Varios futuros.
   - Varios futuros (Escenarios): Lo que importa no es un número exacto sino el riesgo de pasar el límite. Sigue: Un aviso con tiempo para actuar.
4. **Aviso**
   - Un aviso con tiempo para actuar: La empresa se entera antes de acercarse a su límite de obligaciones financieras.

## Por qué está hecha así
Termina en un aviso y no en una gráfica, porque el fin era que alguien actuara a tiempo.

## Qué se decidió y por qué
- **No solo el pasado**: Precios y contratos explican buena parte del movimiento, así que los modelos también los miran.
- **Varios futuros en lugar de un número**: Lo que importa es el riesgo de pasar el límite.

## Componentes
- **Series de tiempo con regresores**: Buscan patrones en el pasado, con ayuda de datos externos.
- **Modelos econométricos**: Miden cómo una cosa mueve a otra.
- **Python**: Corre los modelos y las tareas automáticas.
- **Bases de datos SQL**: Guardan los datos del mercado en orden y listos para usarse.

## Resultado
Los pronósticos avisaban a tiempo del riesgo financiero.

## De qué se alimenta el pronóstico
| Dato | Qué aporta |
|---|---|
| Energía asignada | Lo que el mercado le dio a cada empresa |
| Mediciones | Lo que se usó de verdad |
| Contratos | Lo que ya está pactado |
| Precios | Lo que mueve la deuda |
| Estados de cuenta | Lo que ya se debe |

## Solo la historia, o con datos de fuera
| Forma | Qué ve | Qué se le escapa |
|---|---|---|
| Solo la historia | Lo que suele pasar | Un cambio repentino de precio |
| Con regresores | También lo que lo explica | Lo que nadie ha registrado |
| Escenarios | Varios futuros posibles | Cuál va a ocurrir |

## Más a fondo
- **Lo que ya se sabe no se pronostica**: Una parte de lo que una empresa va a deber ya está en sus estados de cuenta. El modelo la toma como dada y solo pronostica lo demás. Es más simple y deja menos lugar al error.
- **El final era un aviso, no una gráfica**: Un pronóstico con el que nadie hace nada no sirve. Lo importante era avisarle a tiempo a la empresa que se acercaba a su límite, para que pudiera actuar.

## Herramientas
Python · SQL · Time Series Forecasting · Econometrics

## Ver también
- [[real-time-credit-scoring|Scoring de crédito en tiempo real]]
- [[llm-evaluation-for-voice-ai|Evaluación de LLM para IA de voz]]
- [[credit-risk-models-for-solar-energy|Modelos de riesgo de crédito para energía solar]]
- [[audio-transcription-on-gpu|Transcripción de audio en GPU]]
- [[collections-score|Score de cobranza]]
- [[activity-sensor-for-diabetes|Sensor de actividad para diabetes]]
