---
id: data-governance-for-a-fintech
tipo: proyecto
titulo: Gobierno de datos para una fintech
resumen: Datos de préstamos que revisan su calidad
origen: pagina
---

# Gobierno de datos para una fintech

## Qué es
Una fintech de préstamos no podía saber si sus datos estaban completos y correctos. Lideré el proyecto que agregó un catálogo, detección automática de cambios y reglas de calidad que corren solas y dejan registro. Fechas: 2025 – 2026.

## El reto
Una fintech de préstamos tenía un data lake, pero nada que le avisara si sus datos estaban completos y correctos.

## Qué hice
- Lideré el proyecto.
- Hicimos un catálogo de cada tabla.
- Agregamos un aviso automático cuando cambia la estructura de los datos.
- Escribimos reglas de calidad que corren solas y dejan un registro que se puede auditar.
- Separamos cargar, revisar y usar los datos, así un problema se detiene antes de llegar al negocio.
- Diseñé la siguiente fase, para que los equipos de negocio encontraran los datos por su cuenta.

## Arquitectura, paso a paso
1. Llegan los datos de préstamos (AWS Glue)
2. Tres revisiones: Un catálogo de cada tabla; Cambios de estructura; Reglas de calidad
3. Un registro que se puede auditar
4. Datos listos para usar

## Por qué está hecha así
Cargar, revisar y usar los datos son pasos separados, así un problema se detiene antes de llegar al negocio.

## Componentes
- **AWS Glue Data Catalog**: Dice qué tablas hay y qué tiene cada una.
- **AWS Glue Data Quality**: Corre las reglas de calidad en cada carga.
- **Detector de cambios**: Avisa cuando una tabla llega con otra forma.
- **Registro para auditoría**: Guarda qué se revisó y qué salió.
- **Pulumi**: Deja la infraestructura en código, para volver a armarla igual.

## Resultado
Los datos se revisan solos y cada revisión deja un registro que se puede auditar.

## Lo que aprendí
Los datos buenos no bastan si el negocio no los encuentra.

## Herramientas
AWS Glue · Data Quality · Pulumi

## Ver también
- [[encrypted-credit-scoring-api|API de scoring con datos cifrados]]
- [[multi-account-aws-landing-zone|Landing zone multicuenta en AWS]]
