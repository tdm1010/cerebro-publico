---
id: usdm-clinical-study-pipeline
tipo: proyecto
titulo: Pipeline de estudios clínicos USDM
resumen: De 3 a 6 minutos por estudio
origen: pagina
---

# Pipeline de estudios clínicos USDM

## Qué es
Los documentos de un estudio clínico se tenían que volver a capturar para poder compartirlos. Construí el proceso que los lee y los convierte en datos digitales estándar, sin código nuevo para cada estudio. Lo hice en EY.

## Ficha
- **Mercado**: Farmacéutica, investigación clínica
- **Empresa**: Una farmacéutica, en EY
- **Hasta dónde llegó**: Construido
- **Mi papel**: Construí todo el proceso
- **Tamaño**: De 3 a 6 minutos por corrida
- **A quién le sirve**: Organizaciones que copian el mismo documento en varios sistemas

## El reto
Los documentos de un estudio clínico se tenían que volver a capturar para poder compartirlos.

## Qué hice
- Construí todo el proceso, del documento a los datos.
- Usé como modelo el estándar oficial de la industria.
- Logré que funcione con estudios nuevos sin código nuevo.
- Si falta un dato, el proceso lo dice en lugar de inventarlo.

## Arquitectura, paso a paso
1. **Origen**
   - El documento del estudio (Protocolo clínico): Describe el estudio para personas: brazos, visitas, actividades y quién puede participar. Sigue: Corre paso por paso.
2. **El proceso**
   - Corre paso por paso (Apache Airflow): Corre cada paso en orden, por su cuenta. Sigue: Lleva cada parte a su lugar.
   - Lleva cada parte a su lugar (Python): Las reglas de conversión llevan cada parte del documento a su lugar en el estándar. Son las mismas para todos los estudios. Sigue: Si falta algo, lo dice.
3. **Revisión**
   - Si falta algo, lo dice: Un dato vacío se queda vacío y se reporta. Nunca se inventa. Sigue: El estudio, como datos.
4. **Estándar**
   - El estudio, como datos (CDISC USDM): El estándar de la industria que describe un estudio clínico para que los sistemas lo lean solos. Sigue: Listo para compartir.
5. **Listo**
   - Listo para compartir (3 a 6 minutos): Nadie lo vuelve a capturar, y dos estudios se pueden comparar.

## En todo el sistema
- Corre en la nube (AWS)
- Un estudio nuevo no pide código nuevo

## Por qué está hecha así
Todos los documentos se llevan al mismo estándar, por eso un estudio nuevo no necesita código nuevo.

## Componentes
- **Apache Airflow**: Corre cada paso en orden, por su cuenta.
- **CDISC USDM**: El estándar de la industria que describe un estudio clínico como datos.
- **Reglas de conversión**: Llevan cada parte del documento a su lugar en el estándar.
- **AWS**: La nube donde corre el proceso.

## Resultado
Cada estudio tarda de 3 a 6 minutos y queda listo para compartirse.

## De un documento a datos que lee un sistema
| Para… | Con un documento | Con USDM |
|---|---|---|
| Compartirlo | Mandar un archivo y volver a capturarlo | El otro sistema lo lee |
| Comparar dos estudios | Leer los dos, lado a lado | Comparar el mismo campo en los dos |
| Sumar un estudio nuevo | Empezar de cero | Correr el mismo proceso |
| Saber qué falta | Alguien tiene que notarlo | El proceso lo reporta |

## Qué describe el estándar
| Parte del estudio | En palabras simples |
|---|---|
| Brazos | Los grupos que reciben cada tratamiento |
| Visitas | Cuándo va cada persona al centro |
| Actividades | Qué se hace en cada visita |
| Criterios | Quién puede participar y quién no |
| Objetivos | Qué quiere contestar el estudio |

## Más a fondo
- **Qué es USDM**: el Unified Study Definitions Model, de CDISC. Describe el diseño de un estudio clínico (brazos, visitas, actividades, criterios para participar y objetivos) como datos y no como un documento, para que los sistemas lo lean solos. Nació de la iniciativa Digital Data Flow, de CDISC y TransCelerate, y su versión 4.0 incluye los elementos del protocolo de ICH M11.
- **Por qué importa**: la definición de un estudio se puede compartir y reutilizar sin volver a capturarla, y dos estudios se pueden comparar.
- **Por qué un campo vacío es buena noticia**: En datos clínicos, un valor inventado es peor que uno que falta. Si el documento no dice algo, el campo se queda vacío y se reporta a quien puede llenarlo. Así se sabe qué se sabe y qué no.

## Herramientas
CDISC USDM · Apache Airflow · AWS

## Ver también
- [[smart-meter-lakehouse|Lakehouse de medidores inteligentes]]
- [[global-financial-lakehouse|Lakehouse financiero global]]
- [[contact-center-data-platform|Plataforma de datos para contact center]]
- [[electricity-market-data-automation|Automatización de datos del mercado eléctrico]]
- [[one-version-of-the-truth|Una sola versión de la verdad]]
