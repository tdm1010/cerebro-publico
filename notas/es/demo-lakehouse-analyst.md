---
id: demo-lakehouse-analyst
tipo: demo
titulo: Demo del Lakehouse Analyst
resumen: Pregúntale a los datos de tres empresas inventadas y cambia de puesto
origen: a mano
---

# Demo del Lakehouse Analyst

Es una copia para probar del [[lakehouse-analyst-agent|Agente Lakehouse Analyst]]. Hace lo mismo que el original, con otra arquitectura más ligera.

## Qué puedes hacer
- Elegir una de tres empresas inventadas: una tienda en línea, una cadena de farmacias o una clínica de estudios. Cada una tiene 6 tablas; la más grande pasa de 145,000 filas.
- Preguntar en lenguaje natural. El agente revisa las tablas, escribe el SQL, lo corre de verdad y explica el resultado.
- Cambiar de puesto (consulta, analista o administrador) y hacer la misma pregunta. Lo que tu puesto no permite, no sale.
- Abrir «Cómo obtuve esta respuesta» y ver cada paso y el SQL.

## Cómo está hecha
1. La página manda la pregunta, la empresa y el puesto a una función en Vercel.
2. Claude decide qué tablas revisar y escribe la consulta.
3. La base de datos (SQLite) aplica los permisos por columna. Si la consulta pide una columna que el puesto no puede ver, la base la niega.
4. La tabla que ves sale directo de la consulta. La IA no la vuelve a escribir.

## En qué se parece y en qué no
Se parece en lo importante: mismas preguntas, mismos tres tipos de empresa, permisos por columna y SQL a la vista. En el original los datos están en Amazon S3 con Apache Iceberg, la consulta corre en Athena y los permisos los pone Lake Formation. Aquí todo cabe en una función, para que mantenerla casi no cueste.

## Los datos
Los productos, medicinas y equipos son conocidos; las ventas, clientes, pacientes y precios son inventados. Los crea un programa con una semilla fija, así que siempre dan los mismos números. Llegan hasta el 30 de noviembre de 2026.
