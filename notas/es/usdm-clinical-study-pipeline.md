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

## El reto
Los documentos de un estudio clínico se tenían que volver a capturar para poder compartirlos.

## Qué hice
- Construí todo el proceso, del documento a los datos.
- Usé como modelo el estándar oficial de la industria.
- Logré que funcione con estudios nuevos sin código nuevo.
- Si falta un dato, el proceso lo dice en lugar de inventarlo.

## Arquitectura, paso a paso
1. Documentos del estudio clínico
2. Un proceso corre solo, paso por paso (Apache Airflow)
3. Si falta algo, lo dice
4. Se convierten a un estándar (CDISC USDM)
5. Datos listos para compartir (3 a 6 minutos)

## Por qué está hecha así
Todos los documentos se llevan al mismo estándar, por eso un estudio nuevo no necesita código nuevo.

## Componentes
- **Apache Airflow**: Corre cada paso en orden, por su cuenta.
- **CDISC USDM**: El estándar de la industria que describe un estudio clínico como datos.
- **Reglas de conversión**: Llevan cada parte del documento a su lugar en el estándar.
- **AWS**: La nube donde corre el proceso.

## Resultado
Cada estudio tarda de 3 a 6 minutos y queda listo para compartirse.

## Herramientas
CDISC USDM · Apache Airflow · AWS

## Ver también
- [[smart-meter-lakehouse|Lakehouse de medidores inteligentes]]
- [[global-financial-lakehouse|Lakehouse financiero global]]
