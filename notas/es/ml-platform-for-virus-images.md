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

## Ficha
- **Mercado**: Farmacéutica, laboratorio
- **Empresa**: Una farmacéutica global, en EY
- **Tipo de trabajo**: Base de la plataforma, construida
- **Mi papel**: Construí la base de la plataforma en AWS
- **Tamaño**: Tres partes que corren por separado
- **A quién le sirve**: Cualquier proceso donde alguien revisa imágenes una por una

## El reto
Una farmacéutica global quería que la IA le ayudara a identificar virus en imágenes de laboratorio.

## Qué hice
- Construí la base de la plataforma en AWS.
- La separé en tres partes: entrenamiento, análisis y resultados.
- Hice que cada parte corra por su cuenta, así una puede cambiar sin detener a las otras.

## Arquitectura, paso a paso
1. **Laboratorio**
   - Imágenes de laboratorio: Son la materia prima: con ellas aprende la IA y ellas son lo que analiza. Sigue: La base que une todo.
2. **Almacén**
   - La base que une todo (AWS): Recibe las imágenes y conecta las tres partes. Sigue: Entrenar la IA, Analizar imágenes.
3. **Tres partes separadas**
   - Entrenar la IA (Databricks): Aprende con imágenes de las que ya se sabe la respuesta. Sigue: Analizar imágenes.
   - Analizar imágenes (AWS): Cada imagen nueva pasa por el modelo. Sigue: Mostrar resultados.
   - Mostrar resultados (AWS): Muestran lo que encontró el modelo. Sigue: Ayuda a identificar un virus.
4. **Quién lo usa**
   - Ayuda a identificar un virus: El modelo ayuda. El especialista decide.

## Por qué está hecha así
Cada parte corre por su cuenta, así una puede cambiar sin detener a las otras.

## Componentes
- **Entrenamiento**: La IA aprende con imágenes de laboratorio, en Databricks.
- **Análisis**: Cada imagen nueva pasa por el modelo.
- **Resultados**: Muestran lo que encontró el modelo.
- **AWS**: Recibe las imágenes y une las tres partes.

## Resultado
La empresa tiene una base modular: puede mejorar el modelo sin tocar lo demás.

## Tres partes, y qué permite cada una
| Parte | Qué hace | Qué se puede cambiar |
|---|---|---|
| Entrenamiento | La IA aprende con imágenes conocidas | El modelo |
| Análisis | Cada imagen nueva pasa por el modelo | Cuántas se procesan |
| Resultados | Muestran lo que encontró el modelo | Cómo lo ve la gente |

## Qué hace la IA y qué hace el especialista
| Paso | Quién |
|---|---|
| Pasar por todas las imágenes | La IA |
| Señalar lo que parece un virus | La IA |
| Confirmarlo | El especialista |

## Herramientas
AWS · Databricks

## Ver también
- [[data-architecture-for-biopharma|Arquitectura de datos para biofarma]]
- [[data-lake-assessment-for-energy|Assessment de data lake para energía]]
- [[point-of-sale-that-works-offline|Punto de venta que funciona sin internet]]
- [[orderly-platform-shutdown|Cierre ordenado de una plataforma]]
- [[stock-referee|Árbitro del inventario]]
- [[every-channel-one-case|Todos los canales, un solo expediente]]
