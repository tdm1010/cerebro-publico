---
id: data-governance-for-a-fintech
tipo: proyecto
titulo: Gobierno de datos para una fintech
resumen: Datos de préstamos que revisan su calidad
origen: pagina
---

# Gobierno de datos para una fintech

## Qué es
Una fintech de préstamos no podía saber si sus datos estaban completos y correctos. Lideré el proyecto que agregó un catálogo de sus tablas y reglas de calidad que dejan registro, en un ambiente de prueba. Fechas: 2025 – 2026.

## Ficha
- **Mercado**: Préstamos digitales
- **Empresa**: Una fintech de préstamos con un data lake ya funcionando
- **Hasta dónde llegó**: Entregado, funcionando en un ambiente de prueba
- **Mi papel**: Lideré el proyecto
- **Tamaño**: Una revisión diaria de la estructura de cada tabla, sobre un lago que ya existía
- **A quién le sirve**: Cualquier empresa que descubre los errores cuando ya están en el reporte

## El reto
Una fintech de préstamos tenía un data lake, pero nada que le avisara si sus datos estaban completos y correctos.

## Qué hice
- Lideré el proyecto.
- Hicimos un catálogo de cada tabla.
- Describimos cada día la estructura de cada tabla, así un cambio se puede ver.
- Escribimos reglas de calidad que dejan un registro que se puede auditar.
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
Funcionó en un ambiente de prueba: los datos se revisan y cada revisión deja un registro que se puede auditar. Los avisos automáticos quedaron para la siguiente fase.

## Números
- **1** revisión de estructura al día por cada tabla
- **0** copias de los datos para revisarlos

## Lo que aprendí
Los datos buenos no bastan si el negocio no los encuentra.

## Qué detecta y qué no
| Problema | ¿Lo detecta? | Cómo, o por qué no |
|---|---|---|
| Una columna nueva o distinta | Sí | El catálogo se actualiza cada día |
| Registros repetidos | Sí, con una regla | Revisa que la llave no se repita |
| Valores vacíos | Sí, con una regla | Revisa las columnas obligatorias |
| Un valor fuera de rango | Sí, con una regla | Alguien tiene que definir el rango |
| Una tabla fuera de la lista | No | Solo se evalúan las tablas críticas |
| Una cifra equivocada que parece normal | No | Cumple todas las reglas escritas |

## Qué cambia en la siguiente fase
| Tema | Hoy | Diseñado, no construido |
|---|---|---|
| Encontrar un dato | Preguntarle al equipo técnico | Buscar en un portal por tema |
| Pedir acceso | Por medio del equipo técnico | Solicitud y aprobación en el mismo portal |
| Saber si es confiable | Leer un registro técnico | Ver una señal clara de su calidad |
| Saber de dónde vino | No se muestra | Ver el camino del origen a la tabla |

## Más a fondo
- **Una tabla, paso a paso**: Los datos llegan por un proceso que ya existía. A las 2 de la mañana cada tabla tiene su propia revisión de columnas y tipos, y se actualiza el catálogo. Otro proceso, que se lanza aparte, toma las tablas críticas, aplica sus reglas y anota el resultado, con un número para rastrearlo.
- **Agregar una tabla sin programar**: La lista de tablas y las reglas viven en un archivo de texto. Para agregar una se escribe su nombre, se elige qué reglas le tocan y se manda el cambio a revisión. Nadie toca el código. Un archivo de ejemplo enseña cómo llenarlo, para evitar errores de formato.
- **Una tabla mala no detiene a las demás**: Cada tabla se evalúa por separado. Si una tiene un problema o su regla está mal escrita, se anota ese error y el proceso sigue con la siguiente. Con una sola revisión para todo, la primera falla dejaría a las demás sin revisar.
- **Cuando desaparece una columna**: Si una columna deja de llegar, el catálogo no la borra. Parece raro, pero es a propósito: borrarla podría romper un reporte que todavía la nombra y se perdería la huella del cambio. Primero se ve, y después una persona decide qué hacer.
- **Los ajustes se revisan antes de crear algo**: Los ajustes están separados del código. Antes de instalar, una capa revisa que no falte nada y corrige detalles sencillos, como el formato de una ruta o de un horario. Un error de dedo se detecta ahí y no cuando ya se creó la mitad de las piezas.
- **Qué cambiaría con más tablas**: Una revisión por tabla es clara y separa las fallas. Con muchas más tablas, también crecería el número de piezas por administrar. La revisión de estructura corre a una hora fija; arrancarla en cuanto llegan los datos quedó fuera de esta etapa.

## Herramientas
AWS Glue · Data Quality · Pulumi

## Ver también
- [[encrypted-credit-scoring-api|API de scoring con datos cifrados]]
- [[multi-account-aws-landing-zone|Landing zone multicuenta en AWS]]
- [[agents-for-a-cybersecurity-company|Agentes para una empresa de ciberseguridad]]
- [[complaints-agent-for-a-regulated-fintech|Agente de quejas para una fintech regulada]]
- [[investor-funnel-by-stages|Embudo de inversionistas por etapas]]
