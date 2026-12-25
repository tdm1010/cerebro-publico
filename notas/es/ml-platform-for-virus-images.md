---
id: ml-platform-for-virus-images
tipo: proyecto
titulo: Plataforma de ML para imágenes de virus
resumen: Una farmacéutica global
origen: pagina
---

# Plataforma de ML para imágenes de virus

## Qué es
Ayuda a la empresa a identificar virus en imágenes de laboratorio. Construí su base en AWS en partes separadas: entrenar la IA, analizar las imágenes y mostrar los resultados corren cada uno por su cuenta. Lo hice en EY.

## El reto
Una farmacéutica global quería que la IA le ayudara a identificar virus en imágenes de laboratorio.

## Qué hice
- Construí la base de la plataforma en AWS.
- La separé en tres partes: entrenamiento, análisis y resultados.
- Hice que cada parte corra por su cuenta, así una puede cambiar sin detener a las otras.

## Arquitectura, paso a paso
1. Imágenes de laboratorio
2. Tres partes, cada una por su cuenta: Entrenar la IA (Databricks); Analizar las imágenes (AWS); Mostrar los resultados (AWS)
3. Ayuda para identificar un virus

## Por qué está hecha así
Cada parte corre por su cuenta, así una puede cambiar sin detener a las otras.

## Componentes
- **Entrenamiento**: La IA aprende con imágenes de laboratorio, en Databricks.
- **Análisis**: Cada imagen nueva pasa por el modelo.
- **Resultados**: Muestran lo que encontró el modelo.
- **AWS**: Recibe las imágenes y une las tres partes.

## Resultado
La empresa tiene una base modular: puede mejorar el modelo sin tocar lo demás.

## Herramientas
AWS · Databricks

## Ver también
- [[data-architecture-for-biopharma|Arquitectura de datos para biofarma]]
- [[data-lake-assessment-for-energy|Assessment de data lake para energía]]
