---
id: activity-sensor-for-diabetes
tipo: proyecto
titulo: Sensor de actividad para diabetes
resumen: Un prototipo, del circuito al código
claves: sensor, diabetes, prototype, prototipo, circuit, circuito, microcontroller, microcontrolador, steps, pasos, sleep, sueno
origen: pagina
---

# Sensor de actividad para diabetes

## Qué es
Construí el prototipo de un sensor para personas con diabetes: el circuito, su microcontrolador y los algoritmos de pasos, ritmo cardiaco, temperatura y sueño. Lo hice en Ibero.

## Ficha
- **Mercado**: Investigación en salud
- **Empresa**: El instituto de investigación aplicada de la Universidad Iberoamericana
- **Tipo de trabajo**: Prototipo de investigación, 2019
- **Mi papel**: Practicante de investigación: circuito, prototipo y algoritmos
- **Tamaño**: 4 mediciones en un solo aparato
- **A quién le sirve**: Quien quiera saber de dónde vengo: física y señales

## El reto
Para estudiar a personas con diabetes, los investigadores necesitaban medir su actividad y algunas señales del cuerpo.

## Qué hice
- Diseñé el circuito y el prototipo físico.
- Programé el microcontrolador que lee los sensores.
- Escribí los algoritmos: pasos, ritmo cardiaco, temperatura y calidad del sueño.

## Arquitectura, paso a paso
1. **En el cuerpo**
   - Movimiento (IMU): Siente la aceleración y el giro. Sigue: Lee las tres señales.
   - Latido (Frecuencia cardiaca): Latidos por minuto. Sigue: Lee las tres señales.
   - Temperatura: De la piel, a lo largo del día. Sigue: Lee las tres señales.
2. **El circuito**
   - Lee las tres señales (Microcontrolador): Decide cuándo leer cada sensor. Tomás diseñó el circuito y su forma física. Sigue: Cuenta pasos, Calidad del sueño.
3. **Los algoritmos**
   - Cuenta pasos: Busca el patrón de un paso dentro del movimiento. Sigue: Un estudio sobre diabetes.
   - Calidad del sueño: Junta quietud, latido y temperatura. Sigue: Un estudio sobre diabetes.
4. **Uso**
   - Un estudio sobre diabetes: Para saber qué tan activas son las personas del estudio.

## Por qué está hecha así
Un solo aparato junta varias mediciones, así las señales son del mismo momento y se pueden comparar.

## Resultado
Un prototipo de investigación que funciona y mide pasos, ritmo cardiaco, temperatura y sueño en un solo aparato.

## Qué medía, y con qué
| Medición | De dónde sale |
|---|---|
| Pasos | Un sensor de movimiento (IMU) |
| Ritmo cardiaco | Su propio sensor |
| Temperatura | Su propio sensor |
| Calidad del sueño | Un algoritmo, con las lecturas |

## Más a fondo
- **Qué medía**: pasos, ritmo cardiaco, temperatura y calidad del sueño.
- **Los algoritmos**: programé cómo sacar cada medida de la señal. Los pasos salen de un sensor de movimiento (IMU).
- **El aparato**: diseñé el circuito y el prototipo físico, y programé el microcontrolador que lo maneja.
- **Dónde**: en el instituto de investigación aplicada de la Universidad Iberoamericana, como practicante, en 2019.

## Ver también
- [[real-time-credit-scoring|Scoring de crédito en tiempo real]]
- [[llm-evaluation-for-voice-ai|Evaluación de LLM para IA de voz]]
- [[electricity-market-forecasting|Pronósticos para el mercado eléctrico]]
- [[credit-risk-models-for-solar-energy|Modelos de riesgo de crédito para energía solar]]
- [[audio-transcription-on-gpu|Transcripción de audio en GPU]]
- [[collections-score|Score de cobranza]]
