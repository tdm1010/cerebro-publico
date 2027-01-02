---
id: smart-meter-lakehouse
tipo: proyecto
titulo: Lakehouse de medidores inteligentes
resumen: De una lectura cada 5 minutos al consumo de cada día
origen: pagina
---

# Lakehouse de medidores inteligentes

## Qué es
Los medidores de una compañía de energía mandan una lectura cada 5 minutos. Las sumas no cuadraban como el negocio las necesitaba, y con ellas se calculan los cobros. Diseñé en Databricks el pipeline nuevo que toma esas lecturas, deja una sola por momento y las suma cada 15 minutos, por hora y por día. Lo hice en EY.

## Ficha
- **Mercado**: Energía
- **Empresa**: Una compañía de luz y gas, en EY
- **Tipo de trabajo**: Llevado a producción. Diciembre de 2023 a octubre de 2024
- **Mi papel**: Ingeniero de datos, a cargo del diseño del pipeline nuevo
- **Tamaño**: 3 mil millones de filas en la tabla más grande, con datos nuevos cada 4 horas
- **A quién le sirve**: Negocios con sensores, medidores o máquinas que miden todo el día

## El reto
Cada medidor manda un valor suelto cada 5 minutos, y no todos significan lo mismo: hay casas que solo consumen y otras, con paneles solares, que también le entregan energía a la red. Los procesos que había perdían información, tardaban mucho y sumaban con reglas que no eran las del negocio. Sin las sumas correctas por hora y por día, no se podían calcular bien los cobros.

## Qué hice
- Fui parte de un equipo de ingenieros de datos, y diseñé el pipeline nuevo completo.
- Entendí las reglas del negocio y las convertí en agregaciones, con Spark SQL y PySpark.
- Organicé los datos en capas: raw, bronze, silver y gold.
- Cambié cálculos lentos por window functions, que aprovechan el procesamiento en paralelo de Spark.
- Mientras se construía el nuevo, rastreé los datos perdidos del anterior, capa por capa.
- También participé en las salidas a producción de noche, con GitLab, y en mover datos a las tablas nuevas.

## Arquitectura, paso a paso
1. **Red eléctrica**
   - Medidores de consumo (Cada 5 minutos): Miden lo que cada casa toma de la red. Sigue: Archivos con lecturas.
   - Medidores con panel solar (En dos sentidos): Miden lo que la casa toma de la red y también lo que sus paneles le entregan. Sigue: Archivos con lecturas.
2. **Amazon S3**
   - Archivos con lecturas (CSV): El software de la compañía junta las lecturas y las deja aquí. Es la zona de llegada. Sigue: Toma cada archivo nuevo.
3. **Raw**
   - Toma cada archivo nuevo (Auto Loader · cada 4 horas): Es semi-streaming: cada 4 horas toma solo los archivos nuevos, y lleva el control de los que ya se cargaron. Sigue: Guarda todo.
   - Guarda todo (3 mil millones de filas): Cada lectura se agrega como llegó, sin revisar si está repetida. Sigue: Deja una por momento.
4. **Bronze**
   - Deja una por momento (Merge · upsert): El medidor, el contrato y la hora identifican cada lectura. Si ya existe se actualiza, y si es nueva se agrega. Sigue: Lecturas únicas.
   - Lecturas únicas (Cada 5 minutos): El detalle de cada medidor, sin nada repetido. De aquí parten las sumas. Sigue: Junta cada 3 lecturas.
5. **Silver**
   - Junta cada 3 lecturas (Window functions): Toma las lecturas en orden de tiempo y las convierte en consumo, con las reglas del negocio. Sigue: Consumo.
   - Consumo (Cada 15 minutos): También se carga con upsert, así una corrección no duplica nada. Sigue: Suma por hora y día.
6. **Gold**
   - Suma por hora y día (Spark SQL · PySpark): Pasa de 15 minutos a la hora, y de la hora al día. Sigue: Consumo final.
   - Consumo final (Por hora y por día): Las tablas que usa el negocio. Sigue: Calcula los cobros, Toma decisiones.
7. **Control**
   - Corre cada capa (Databricks Jobs): Los jobs arrancan cada capa. Sigue: Toma cada archivo nuevo.
   - Busca lo que no cuadra (Capa por capa): Cuando una suma no cuadra, se compara tabla por tabla hasta encontrar la causa. La corrección se hace en raw o en bronze. Sigue: Guarda todo, Deja una por momento.
   - Reglas del negocio (Por tipo de medidor): Dicen qué significa cada lectura y cómo se suma. Sigue: Junta cada 3 lecturas, Suma por hora y día.
8. **GitLab**
   - Publica los cambios (De noche): El código y los jobs pasan a producción desde GitLab, de noche. Sigue: Corre cada capa.
9. **Negocio**
   - Calcula los cobros (Con el consumo real): Los cobros se calculan con el consumo por hora y por día.
   - Toma decisiones (Tableros): Los tableros leen la capa gold.

## En todo el sistema
- El código y los jobs pasan a producción de noche (GitLab)
- Cada capa actualiza sin repetir (Merge · upsert)

## Por qué está hecha así
Cada capa parte de una que ya se revisó. Si una suma no cuadra, se puede regresar paso a paso hasta la lectura original.

## Qué se decidió y por qué
- **Primero guardar todo, y limpiar después**: La capa raw recibe cada archivo sin revisar si está repetido. Si algo no cuadra después, ahí está el original para comparar.
- **La hora de la lectura es parte del identificador**: Un mismo medidor no puede tener dos lecturas en el mismo momento. Con el medidor, el contrato y la hora, cada lectura es única.
- **Sumar por pasos**: De 5 a 15 minutos, de 15 minutos a la hora y de la hora al día. Cada capa parte de una que ya se revisó.

## Lo más difícil
Encontrar dónde dejaba de cuadrar un número. Mientras se construía el pipeline nuevo, el anterior seguía perdiendo información, y había que comparar capa por capa y tabla por tabla hasta llegar a la causa. A veces era una agregación, y a veces el archivo ya había llegado mal.

## Qué salió mal y cómo se resolvió
- **Una tabla con 3 mil millones de filas**: La capa raw era pesada y difícil de mantener. Bronze guarda solo las lecturas únicas, y así las capas que siguen trabajan con menos datos.
- **Casas que también producen energía**: Sus medidores miden en dos sentidos. Una de las muchas reglas separa lo que toman de la red y lo que le entregan.
- **Cambiar un pipeline que se está usando**: Los cambios salían a producción de noche con GitLab, y los datos se movían a las tablas nuevas.

## Componentes
- **Amazon S3**: A donde llegan los archivos con las lecturas, en CSV.
- **Auto Loader**: Cada 4 horas toma los archivos nuevos y lleva el control de los que ya se cargaron (semi-streaming).
- **Merge / upsert**: Actualiza lo que ya existe y agrega lo nuevo, sin lecturas repetidas.
- **Window functions**: Suman grupos de lecturas en orden de tiempo.
- **Spark SQL · PySpark**: Las reglas del negocio, escritas como código.
- **Databricks Jobs**: Corren cada capa.
- **GitLab**: Lleva cada cambio de código y de jobs a producción.

## Resultado
El pipeline nuevo quedó en producción y bajaron mucho los tickets por datos incorrectos. El negocio recibió sus sumas por hora y por día para sus tableros y para calcular cobros. Al terminar me nombraron MVP del proyecto.

## Lo que aprendí
Entender qué significa cada lectura antes de sumarla. Si la regla está mal, la suma sale mal aunque el proceso sea rápido.

## Por dónde pasa una lectura
| Capa | Qué guarda | Qué se hace ahí |
|---|---|---|
| Raw | Todo lo que llega | Se guarda sin revisar si está repetido |
| Bronze | Una lectura por momento, cada 5 minutos | Se quitan las repetidas con merge y upsert |
| Silver | Sumas cada 15 minutos | Se juntan cada 3 lecturas, con las reglas del negocio |
| Gold | Sumas por hora y por día | Alimentan los tableros y el cálculo de cobros |

## Dos tipos de medidor
| Tipo | Qué mide | Qué hay que cuidar |
|---|---|---|
| Consumo | Lo que la casa toma de la red | Que no falte ni se repita una lectura |
| Con paneles solares | Lo que toma y también lo que entrega | No mezclar los dos sentidos al sumar |

## Qué estaba mal y qué hice
| Problema | Qué hice |
|---|---|
| Las sumas no cuadraban | Las reglas del negocio en cada capa |
| Se perdía información | Una capa que guarda todo lo que llega |
| Una lectura se podía contar dos veces | Una por medidor, contrato y momento |
| Procesar tardaba demasiado | Window functions que corren en paralelo |

## Más a fondo
- **Mi papel**: ingeniero de datos, parte de un equipo. Diseñé el pipeline nuevo completo y di soporte al anterior mientras se construía. Fue mi primer proyecto en EY, de diciembre de 2023 a octubre de 2024.
- **De quién son los datos**: de una compañía que vende luz y gas. El nombre es confidencial. Cada hogar con contrato tiene un medidor.
- **Para qué se usan**: para calcular los cobros con el consumo real por hora y por día, y para los tableros con los que decide el negocio.
- **Cómo era antes**: se perdía información, las agregaciones no eran las que el negocio necesitaba y los procesos tardaban mucho, porque no aprovechaban el procesamiento en paralelo de Spark.
- **Qué manda un medidor**: un valor suelto cada 5 minutos. Para que sirva, hay que convertirlo en consumo acumulado.
- **Los tipos de medidor**: unos solo miden consumo. Otros son de casas con energía solar, que consumen de la red y también le entregan. Cada tipo tiene sus reglas; separar los dos sentidos es una de muchas.
- **Cómo llegan los datos**: el software de la compañía deja archivos CSV en S3, en la zona de llegada. Auto Loader toma cada archivo nuevo y controla cuáles ya se cargaron.
- **Cada cuánto entran los datos**: el proceso es semi-streaming. Los medidores miden cada 5 minutos, y Auto Loader corre cada 4 horas y carga solo los archivos nuevos.
- **La capa raw**: guarda todo lo que llega, sin revisar si está repetido. Llegó a tener 3 mil millones de filas, y por eso era pesada y difícil de mantener.
- **La capa bronze**: mantiene el detalle de cada 5 minutos, pero con lecturas únicas. Aquí empieza el merge con upsert.
- **Cómo se identifica una lectura**: por el medidor, el contrato y la hora en que se midió. Un medidor no puede tener dos lecturas en el mismo momento.
- **La capa silver**: junta cada 3 lecturas en una suma de 15 minutos, con las reglas del negocio. También se carga con upsert.
- **La capa gold**: tiene las sumas que usa el negocio. De 15 minutos se pasa a la hora, y de la hora al día.
- **Con qué se calcula**: Spark SQL y PySpark, con muchas window functions para controlar las sumas en cada etapa.
- **Lo más difícil**: entender las reglas de negocio, y encontrar dónde dejaba de cuadrar un número. Se comparaba capa por capa y tabla por tabla. A veces la causa era una agregación y a veces el archivo ya había llegado mal; entonces se levantaba un reporte.
- **El mantenimiento de las tablas**: muchas veces hubo que corregir datos en raw o en bronze. Eran las más difíciles de tocar, porque son las que más filas tienen.
- **Cómo salían los cambios**: con GitLab, tanto el código como los jobs. Las salidas a producción eran de noche: corregir datos, probar versiones nuevas del pipeline, agregar columnas y mover datos a tablas nuevas.
- **El resultado**: el pipeline nuevo terminó con éxito y los tickets por datos incorrectos bajaron mucho. No hay una cifra pública de cuánto.
- **Reconocimiento**: al terminar me nombraron colaborador MVP del proyecto.
- **Qué aprendí**: con este proyecto mejoré en ingeniería y arquitectura de datos. Lo primero es entender qué significa cada lectura, antes de sumarla.

## Herramientas
Databricks · Auto Loader · Spark SQL · PySpark · Delta Lake · Amazon S3 · GitLab

## Ver también
- [[usdm-clinical-study-pipeline|Pipeline de estudios clínicos USDM]]
- [[global-financial-lakehouse|Lakehouse financiero global]]
- [[contact-center-data-platform|Plataforma de datos para contact center]]
- [[electricity-market-data-automation|Automatización de datos del mercado eléctrico]]
- [[one-version-of-the-truth|Una sola versión de la verdad]]
