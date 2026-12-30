---
id: data-governance-for-a-fintech
tipo: proyecto
titulo: Gobierno de datos para una fintech
resumen: Datos de préstamos que revisan su calidad
origen: pagina
---

# Gobierno de datos para una fintech

## Qué es
Una fintech de préstamos no podía saber si sus datos estaban completos y correctos. Lideré el proyecto que agregó un catálogo de sus tablas y reglas de calidad que corren solas y dejan registro, en un ambiente de prueba. Fechas: 2025 – 2026.

## El reto
Una fintech de préstamos tenía un data lake, pero nada que le avisara si sus datos estaban completos y correctos.

## Qué hice
- Lideré el proyecto.
- Hicimos un catálogo de cada tabla.
- Describimos cada día la estructura de cada tabla, así un cambio se puede ver.
- Escribimos reglas de calidad que corren solas y dejan un registro que se puede auditar.
- Hicimos que observe sin detener nada: primero se aprende qué reglas sirven.
- Diseñé la siguiente fase, para que los equipos de negocio encontraran los datos por su cuenta.

## Arquitectura, paso a paso
1. **El lago que ya existía**
   - Los datos de préstamos (Amazon S3): Ya llegaban cada día. No se mueven ni se copian: se revisan donde están. Sigue: Mira cada tabla.
2. **Catálogo**
   - Mira cada tabla (Glue Crawler): Uno por tabla. Si uno falla, los demás siguen. Sigue: Qué hay y qué forma tiene.
   - Qué hay y qué forma tiene (Glue Data Catalog): Si cambia una columna, aquí se ve. Nunca borra lo que ya estaba descrito. Sigue: Las aplica a cada tabla.
3. **Calidad**
   - Las reglas, como código (JSON): Con versiones y revisión. Una regla se reutiliza en muchas tablas. Sigue: Las aplica a cada tabla.
   - Las aplica a cada tabla (Glue Data Quality): A una lista explícita de tablas críticas. El sistema no adivina cuáles importan. Sigue: Qué se revisó y qué salió.
4. **Registro**
   - Qué se revisó y qué salió (CloudWatch): Tabla, reglas, resultado y error de cada corrida.

## En todo el sistema
- Permisos mínimos, en dos capas (IAM + Lake Formation)
- Todo como código (Pulumi)

## Por qué está hecha así
Primero observa, sin detener nada. Una regla nueva puede estar mal, y parar la operación por ella costaría más que el error que busca.

## Qué se decidió y por qué
- **Observar sin detener**: Primero se aprende qué reglas sirven. Detener una carga viene después.
- **Reglas con historia**: Viven en archivos con versiones, así se sabe quién cambió qué.
- **Una lista escrita de tablas críticas**: Cuáles importan lo decide el negocio, no el sistema.

## Qué salió mal y cómo se resolvió
- **El servicio pide un juego de reglas por tabla**: Escribimos reglas generales que se expanden solas al instalar.
- **El orden importa**: Una regla no se puede crear si su tabla aún no está en el catálogo. Se fijó la secuencia: catálogo, reglas, evaluación.

## Componentes
- **AWS Glue Data Catalog**: Dice qué tablas hay y qué tiene cada una.
- **AWS Glue Data Quality**: Corre las reglas de calidad en las tablas críticas.
- **AWS Glue Crawler**: Recorre cada tabla todos los días y describe su forma.
- **Registro para auditoría**: Guarda qué se revisó y qué salió.
- **Pulumi**: Deja la infraestructura en código, para volver a armarla igual.

## Resultado
Funcionó en un ambiente de prueba: los datos se revisan solos y cada revisión deja un registro que se puede auditar. Los avisos automáticos quedaron para la siguiente fase.

## Lo que aprendí
Los datos buenos no bastan si el negocio no los encuentra.

## Herramientas
AWS Glue · Data Quality · Pulumi

## Ver también
- [[encrypted-credit-scoring-api|API de scoring con datos cifrados]]
- [[multi-account-aws-landing-zone|Landing zone multicuenta en AWS]]
- [[agents-for-a-cybersecurity-company|Agentes para una empresa de ciberseguridad]]
- [[complaints-agent-for-a-regulated-fintech|Agente de quejas para una fintech regulada]]
- [[investor-funnel-by-stages|Embudo de inversionistas por etapas]]
