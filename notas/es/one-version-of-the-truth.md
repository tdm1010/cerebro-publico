---
id: one-version-of-the-truth
tipo: proyecto
titulo: Una sola versión de la verdad
resumen: Una propuesta: que el reporte y el tablero coincidan
claves: truth, verdad, version, report, reporte, dashboard, tablero, mismatch, no, coincide, cuadra, cuadran, data, quality, calidad, de, datos, glue, athena, voice, analytics, analitica, de, voz, single, source, una, sola, fuente
origen: pagina
---

# Una sola versión de la verdad

## Qué es
En una empresa de analítica de voz, el reporte que se descargaba no coincidía con el tablero. Cuando dos números no cuadran, el cliente deja de creer en los dos. El equipo propuso que ambos salgan de la misma fuente. Fechas: 2026.

## Ficha
- **Mercado**: Analítica de voz
- **Empresa**: Una empresa de analítica de voz
- **Tipo de trabajo**: Propuesta de arquitectura
- **Mi papel**: El equipo la propuso
- **Tamaño**: Un plan de 12 hitos y tres frentes en paralelo
- **A quién le sirve**: Empresas donde el archivo y el tablero muestran números distintos

## El reto
El reporte y el tablero salían de dos sistemas distintos, y había dos fechas que se podían tomar como la oficial.

## Qué hice
- El equipo buscó las causas antes de proponer la solución.
- Propusimos una sola versión final de los datos para el reporte y para el tablero.
- Agregamos reglas de calidad que revisan los datos, y avisos cuando algo no cuadra.
- Elegimos completar la plataforma que ya existía, sin rehacerla.

## Arquitectura, paso a paso
Es un diseño de arquitectura.
1. **Los datos**
   - Como llegan (Amazon S3): Se guarda el original, para poder volver a él. Sigue: Limpios.
   - Limpios (AWS Glue): Se corrigen los formatos antes de calcular algo. Sigue: La versión oficial.
2. **Una sola fuente**
   - La versión oficial (AWS Glue): Aquí se calculan los totales una vez, con una sola fecha oficial. Sigue: Revisa la calidad.
   - Revisa la calidad (Glue Data Quality): Las reglas revisan los datos y dejan un registro que se puede consultar. Sigue: El reporte, El tablero.
3. **Dos salidas**
   - El reporte (API Gateway + Athena): Consulta la versión oficial y entrega el archivo con un enlace temporal. Sigue: Ve el mismo número.
   - El tablero (QuickSight): Usa la misma versión y actualiza solo lo nuevo. Sigue: Ve el mismo número.
4. **El cliente**
   - Ve el mismo número: En el archivo y en la pantalla.

## En todo el sistema
- Métricas y avisos al equipo (CloudWatch + SNS)

## Por qué está hecha así
Dos reportes que calculan por separado terminan sin coincidir. Si el total se calcula una vez, no hay nada que conciliar.

## Qué se decidió y por qué
- **Una sola fuente para los dos**: Corregir por separado el reporte y el tablero dejaba el mismo problema para después.
- **Una sola fecha oficial**: Había dos. Con fechas distintas, dos totales correctos no coinciden.
- **Completar, y no rehacer**: La plataforma ya existía. Se agregó lo que faltaba.
- **No prometer tiempo real**: En cada tabla se decide si conviene una copia guardada o consultar directo.

## Qué podía fallar y cómo lo resuelve el diseño
- **Cada cliente tiene campos distintos**: Si uno cambia el nombre de un campo, el tablero sale con huecos. Las reglas propuestas revisan esas uniones y avisan al equipo antes de que el cliente lo note.
- **No había dónde probar**: No existía un ambiente de desarrollo. Por eso el plan solo suma a la plataforma, sin rehacerla, y prueba cada regla primero en una parte pequeña de los datos.

## Resultado
Una propuesta en 12 hitos para que el reporte y el tablero lean la misma tabla. La meta: actualizar lo crítico cada 15 minutos, y no una vez por noche.

## Números
- **15 min** meta de actualización de lo crítico, en el diseño
- **12** hitos en el plan
- **10–90** campos propios por documento

## Lo que aprendí
Si dos reportes calculan lo mismo por separado, tarde o temprano van a decir cosas distintas.

## Por qué no cuadraban los números
| Causa | Qué se propuso |
|---|---|
| El archivo y el tablero leían sistemas distintos | Los dos leen la misma tabla final |
| Dos columnas de fecha | La fecha de cierre; si falta, la del registro |
| Nadie revisaba los datos de manera formal | Reglas escritas, con su tabla de resultados |
| El tablero se actualizaba una vez por noche | La meta: cada 15 minutos en lo crítico |

## Qué entraba y qué quedaba fuera
| Tema | En la primera versión | Quedaba fuera |
|---|---|---|
| Reportes | Un prototipo con los 3 a 5 principales | Reemplazarlos todos |
| Plataforma de datos | Una columna nueva y una tabla de resultados | Rehacer sus capas |
| Velocidad | Actualizar cada 15 minutos, como meta | Tiempo real estricto |
| Indicadores | Un catálogo y el cuadre de los 10 principales | Predicciones |

## Más a fondo
- **Cómo difieren dos totales correctos**: Imagina una llamada que empieza el lunes en la noche y se cierra el martes. Si un reporte cuenta por inicio y otro por cierre, esa llamada cae en días distintos. Los dos suman bien y no coinciden. Por eso el diseño usa una sola fecha oficial y deja escrita la regla.
- **Qué guardaría cada regla de calidad**: Cada vez que corre una regla, guardaría qué tabla revisó, qué valor encontró, qué límite tenía y si pasó. Ese registro se conservaría 12 meses. Así, cuando alguien pregunta desde cuándo está mal un número, hay una historia que se puede consultar.
- **Tres niveles de gravedad**: No todas las fallas merecen despertar a alguien. Las reglas serían críticas, altas o bajas, y una falla crítica mandaría un mensaje al canal del equipo. El diseño también incluía cómo aprobar reglas nuevas y manejar falsas alarmas, para que la gente no terminara por ignorar los avisos.
- **Cuando un cliente renombra un campo**: Cada cliente puede tener de 10 a 90 campos propios por documento. Si uno cambia un nombre, se rompe la unión que depende de él y el tablero sale con huecos. Las reglas propuestas revisarían esas uniones y avisarían al equipo antes de que el cliente lo notara.
- **Cómo cambiar sin un ambiente de pruebas**: No había un lugar aparte para probar, así que el plan puso dos límites. Las reglas nuevas correrían primero sobre una parte pequeña de los datos. Y los cambios a las tablas solo podían agregar columnas, nunca reemplazar una, para que lo que ya funcionaba siguiera leyendo lo mismo.
- **Copia guardada o consulta directa**: Una copia guardada abre rápido, pero ocupa espacio y se hace vieja. Una consulta directa siempre está al día, pero puede ser lenta y cobra por cada uso. El plan era medir tabla por tabla: lo crítico en copia, y las tablas grandes que pocos abren, directo.

## Herramientas
AWS Glue · Glue Data Quality · Amazon Athena · AWS Lambda · Amazon API Gateway · Amazon S3 · Amazon QuickSight · Amazon CloudWatch

## Ver también
- [[usdm-clinical-study-pipeline|Pipeline de estudios clínicos USDM]]
- [[smart-meter-lakehouse|Lakehouse de medidores inteligentes]]
- [[global-financial-lakehouse|Lakehouse financiero global]]
- [[contact-center-data-platform|Plataforma de datos para contact center]]
- [[electricity-market-data-automation|Automatización de datos del mercado eléctrico]]
