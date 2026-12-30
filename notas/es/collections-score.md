---
id: collections-score
tipo: proyecto
titulo: Score de cobranza
resumen: A quién llamar primero
claves: collections, cobranza, collection, debt, deuda, deudores, lightgbm, overdue, atraso
origen: pagina
---

# Score de cobranza

## Qué es
Una entidad financiera con cuentas atrasadas quiere saber a quién llamar primero. Integré los modelos a la plataforma y construí el proceso que recibe un archivo y lo regresa con la calificación. Lo hice en DataKnow.

## Ficha
- **Mercado**: Crédito y cobranza
- **Empresa**: Una empresa de información crediticia
- **Hasta dónde llegó**: Probado en producción en octubre de 2023
- **Mi papel**: Integré los modelos y construí el proceso
- **Tamaño**: 4 modelos y unas 160 variables
- **A quién le sirve**: Equipos que deben decidir a quién contactar primero

## El reto
Quien debe pocos días no se comporta como quien debe meses. Y el resultado depende de qué entidad pregunta.

## Qué hice
- Integré el score al mismo orquestador que usaban los otros modelos.
- Construí el proceso por archivos: recibe, cruza los datos, califica y entrega.
- El equipo de ciencia de datos entrenó los cuatro modelos, uno para cada etapa del atraso.
- Reescribimos un modelo para que corriera en la plataforma, y lo comparamos con el original.

## Arquitectura, paso a paso
1. **El archivo**
   - La lista de cuentas (Buzón seguro): La entidad financiera deja su archivo, y eso arranca el proceso. Sigue: Una carpeta para cada una.
   - Una carpeta para cada una (S3 + Lambda): La carpeta dice de quién es el archivo. Sigue: Cruza sus cuentas.
2. **Contexto**
   - Cruza sus cuentas (Delta Lake): Cuánto de la deuda es con esa entidad y cuánto con otras. Sigue: Agrega las variables.
   - Agrega las variables (Feature Store): Con solo el documento de la persona. Sigue: ¿A quién se califica?.
3. **Cuatro modelos**
   - ¿A quién se califica? (Reglas): Primero separa a quienes no debe calificar, y dice por qué. Sigue: Uno para cada etapa.
   - Uno para cada etapa (LightGBM): Quien debe pocos días se comporta distinto de quien debe meses. Sigue: A quién llamar primero.
4. **Entrega**
   - A quién llamar primero: Calificación y grupo, con las mismas columnas que mandó el cliente.

## Por qué está hecha así
No se calculó por adelantado porque el resultado depende de quién pregunta. Por eso trabaja por archivos.

## Qué se decidió y por qué
- **Cuatro modelos y no uno**: Uno para cada etapa del atraso.
- **Por archivos, no calculado por adelantado**: El resultado depende de qué entidad pregunta.
- **Regresar las columnas del cliente**: Así no tiene que unir dos archivos.

## Qué salió mal y cómo se resolvió
- **El modelo no hablaba el idioma de la plataforma**: Hubo que reescribirlo. Comparamos las dos versiones antes de cambiar.

## Resultado
Se probó en producción en 2023. En una muestra de 50 casos, la versión nueva coincidió con la original en todos. No tengo una medición de cuánto más se cobró.

## Cuatro etapas, cuatro modelos
| Etapa | Quién está ahí |
|---|---|
| Preventiva | Va al corriente, pero se puede atrasar |
| Temprana | Se acaba de atrasar |
| Intermedia | Lleva un tiempo atrasado |
| Tardía | Lleva mucho sin pagar |

## Qué entra y qué sale
| Momento | Archivo | Qué trae |
|---|---|---|
| Entra | La lista de cuentas | También sus propias columnas |
| Sale | La lista calificada | Calificación, grupo y sus columnas |
| Sale | El resumen | Cuántos se calificaron y cuántos no |

## Más a fondo
- **La misma persona, dos respuestas**: Alguien puede deberle mucho a una entidad y casi nada a otra. El proceso calcula qué parte de la deuda es con quien pregunta y cuánta con las demás. Por eso el resultado no se puede dejar listo antes.
- **Las reglas viajan con el modelo**: Antes de calificar, separa a quienes no se debe calificar, como empresas o personas sin cuentas activas. Esas reglas viven dentro del modelo, así nadie lo puede usar sin ellas.
- **Cada modelo trae su explicación**: Junto a cada modelo se guardó qué pesa más en su resultado. En crédito, un número que nadie puede explicar es difícil de defender ante quien lo recibe.

## Herramientas
Databricks · LightGBM · MLflow · Delta Lake · AWS Lambda · Amazon S3

## Ver también
- [[real-time-credit-scoring|Scoring de crédito en tiempo real]]
- [[llm-evaluation-for-voice-ai|Evaluación de LLM para IA de voz]]
- [[electricity-market-forecasting|Pronósticos para el mercado eléctrico]]
- [[credit-risk-models-for-solar-energy|Modelos de riesgo de crédito para energía solar]]
- [[audio-transcription-on-gpu|Transcripción de audio en GPU]]
- [[activity-sensor-for-diabetes|Sensor de actividad para diabetes]]
