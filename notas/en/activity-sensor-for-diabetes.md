---
id: activity-sensor-for-diabetes
tipo: proyecto
titulo: Activity Sensor for Diabetes
resumen: A prototype, from circuit to code
claves: sensor, diabetes, prototype, prototipo, circuit, circuito, microcontroller, microcontrolador, steps, pasos, sleep, sueno
origen: pagina
---

# Activity Sensor for Diabetes

## What it is
I built the prototype of a sensor for people with diabetes: the circuit, its microcontroller and the algorithms for steps, heart rate, temperature and sleep. I did it at Ibero.

## Project facts
- **Market**: Health research
- **Company**: The applied research institute of Universidad Iberoamericana
- **Type of work**: Research prototype, 2019
- **My role**: Research intern: circuit, prototype and algorithms
- **Size**: 4 measurements in one device
- **Who it helps**: Anyone who wants to know where I come from: physics and signals

## The challenge
To study people with diabetes, the researchers needed to measure their activity and some signals of the body.

## What I did
- I designed the circuit and the physical prototype.
- I programmed the microcontroller that reads the sensors.
- I wrote the algorithms: steps, heart rate, temperature and quality of sleep.

## Architecture, step by step
1. **On the body**
   - Movement (IMU): It feels acceleration and turning. Next: Reads the three signals.
   - Heartbeat (Heart rate): Beats per minute. Next: Reads the three signals.
   - Temperature: Of the skin, throughout the day. Next: Reads the three signals.
2. **The circuit**
   - Reads the three signals (Microcontroller): It decides when to read each sensor. Tomás designed the circuit and its physical shape. Next: Counts steps, Quality of sleep.
3. **The algorithms**
   - Counts steps: It looks for the pattern of a step within the movement. Next: A study on diabetes.
   - Quality of sleep: It joins stillness, heartbeat and temperature. Next: A study on diabetes.
4. **Use**
   - A study on diabetes: To know how active the people in the study are.

## Why it is built this way
A single device joins several measurements, so the signals are from the same moment and can be compared.

## Result
A working research prototype that measures steps, heart rate, temperature and sleep in a single device.

## What it measured, and with what
| Measurement | Where it comes from |
|---|---|
| Steps | A motion sensor (IMU) |
| Heart rate | Its own sensor |
| Temperature | Its own sensor |
| Sleep quality | An algorithm, from the readings |

## In more detail
- **What it measured**: steps, heart rate, temperature and sleep quality.
- **The algorithms**: I programmed how to get each measure out of the signal. Steps come from a motion sensor (IMU).
- **The device**: I designed the circuit and the physical prototype, and programmed the microcontroller that runs it.
- **Where**: at Universidad Iberoamericana's applied research institute, as an intern, in 2019.

## See also
- [[real-time-credit-scoring|Real-Time Credit Scoring]]
- [[llm-evaluation-for-voice-ai|LLM Evaluation for Voice AI]]
- [[electricity-market-forecasting|Electricity Market Forecasting]]
- [[credit-risk-models-for-solar-energy|Credit Risk Models for Solar Energy]]
- [[audio-transcription-on-gpu|Audio Transcription on GPU]]
- [[collections-score|Collections Score]]
