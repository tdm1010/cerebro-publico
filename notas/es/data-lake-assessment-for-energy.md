---
id: data-lake-assessment-for-energy
tipo: proyecto
titulo: Assessment de data lake para energía
resumen: ¿El diseño es correcto antes de invertir más?
origen: pagina
---

# Assessment de data lake para energía

## Qué es
Una empresa de energía quería saber si el diseño de su data lake era correcto antes de invertir más. Entregué el diseño recomendado, una calculadora de costos y un plan de 22 semanas. Fechas: 2026.

## El reto
Una empresa de energía quería saber si el diseño de su data lake era correcto antes de invertir más.

## Qué hice
- Revisé 14 áreas en 2 semanas, como arquitecto líder: cómo entran los datos, cómo se procesan, quién los ve, cómo se vigilan y cuánto cuestan.
- Recomendé guardar todo el historial en la capa limpia, porque las auditorías lo usan.
- Recomendé una sola herramienta para transformar los datos, en vez de tres.
- Calculé el costo de 3 escenarios, según cuánto crezcan los datos.
- Convertí las recomendaciones en un plan de 22 semanas, en el orden que conviene.

## Arquitectura, paso a paso
1. Los cambios de las bases de origen (AWS DMS)
2. El data lake, en capas: Crudo (Amazon S3); Limpio, con todo su historial (Apache Iceberg)
3. Una sola herramienta para transformarlos, en vez de tres (dbt)
4. Quién puede ver cada tabla (Lake Formation)
5. Quién los usa: Auditorías; Análisis

## Por qué está hecha así
Las auditorías miran hacia atrás, por eso todo el historial se queda en los datos limpios. Y una herramienta se mantiene mejor que tres.

## Componentes
- **AWS DMS**: Copia los cambios de las bases de origen.
- **Amazon S3 + Apache Iceberg**: Guardan los datos en capas, con su historial.
- **dbt**: La única herramienta que transforma los datos.
- **AWS Step Functions**: Ordena los pasos y reintenta los que fallan.
- **AWS Lake Formation**: Decide quién ve cada tabla y columna.
- **Calculadora de costos**: Compara 3 escenarios antes de gastar.

## Resultado
En 2 semanas la empresa tuvo el diseño, su costo y un plan de 22 semanas para decidir.

## Números
- **14** áreas revisadas
- **2** semanas
- **3** escenarios de costo

## Lo que aprendí
Cuando cada decisión cita su fuente, los huecos salen a la luz.

## Más a fondo
- **El historial**: se guarda en la capa limpia y no solo en la cruda, porque a los auditores les sirve un dato ya entendible y con todos sus cambios.
- **Una herramienta en vez de tres**: cada motor de transformación pide su propio conocimiento, sus pruebas y su forma de fallar. Con dbt, las reglas viven en un solo lugar.
- **Cómo trabajé**: una bitácora donde cada decisión cita de dónde sale.
- **Qué haría distinto**: cruzar todos los documentos entre sí antes de entregar, y revisar la carga del equipo antes de comprometer semanas.

## Herramientas
AWS · Apache Iceberg · dbt · AWS Lake Formation

## Ver también
- [[data-architecture-for-biopharma|Arquitectura de datos para biofarma]]
- [[ml-platform-for-virus-images|Plataforma de ML para imágenes de virus]]
