---
id: pharmacy-data-platform
tipo: proyecto
titulo: Plataforma de datos para farmacias
resumen: El catálogo que consulta un agente de IA
origen: pagina
---

# Plataforma de datos para farmacias

## Qué es
Una cadena de farmacias tenía sus productos escritos como etiquetas cortas. Construí la plataforma que los limpia, los cruza con el registro sanitario oficial y publica el catálogo que consulta su agente de IA. Fechas: 2026.

## Ficha
- **Mercado**: Farmacias
- **Empresa**: Una cadena de farmacias con miles de productos escritos como etiquetas cortas
- **Hasta dónde llegó**: Primera parte construida y usada por el agente en su piloto
- **Mi papel**: La diseñé y la construí
- **Tamaño**: 21,000 productos en el catálogo publicado, cruzados con casi 15,000 registros oficiales
- **A quién le sirve**: Cualquier negocio cuya lista de productos la tenga que entender una persona o una IA

## El reto
Los productos eran etiquetas cortas, como las de un ticket. No decían claro la sustancia, la marca ni si piden receta, y un agente de IA no puede adivinar eso.

## Qué hice
- Guardo cada archivo original sin tocarlo, con un registro de dónde salió.
- Construí tres capas con dbt: crudo, limpio y listo para usar. Cada fila dice de qué archivo y de qué corrida viene.
- Crucé los productos con el registro sanitario oficial para saber la sustancia, la marca y si piden receta. Si los registros empatan, dice que con receta.
- Escribí una prueba que falla si entre el archivo original y la primera capa falta una sola fila.
- Publico el catálogo por versiones: el agente solo pasa a uno nuevo cuando está completo.
- Sumé el directorio de sucursales, con la ubicación de cada una en el mapa.

## Arquitectura, paso a paso
1. **Fuentes**
   - Copia del sistema de operación (RDS Snapshot Export): Se exporta desde un respaldo: sin tocar la base viva y sin usar su contraseña. Sigue: Cada lote, sin tocar.
   - Registro sanitario oficial (Archivo público): Dice qué contiene cada medicina y si pide receta. Sigue: Cada lote, sin tocar.
   - Sucursales (Amazon Location): Cada dirección se vuelve coordenadas para encontrar la más cercana. Sigue: Cada lote, sin tocar.
2. **Tal como llegó**
   - Cada lote, sin tocar (Amazon S3): Con su origen, fecha y huella. Todo se puede volver a procesar. Sigue: Bronze: con su historia.
3. **Limpieza**
   - Bronze: con su historia (Iceberg + Athena): Todos los lotes, y de dónde salió cada fila. Sigue: Silver: producto limpio.
   - Silver: producto limpio (dbt): Sustancia, marca y receta. Cuando dos fuentes no coinciden, gana la opción más segura. Sigue: Gold: solo lo que se sirve.
4. **Entrega**
   - Gold: solo lo que se sirve (Iceberg): Productos activos, sin precios ni existencias: lo que no hace falta no viaja. Sigue: Publica sin sustos, Los analistas.
   - Publica sin sustos (Python): Sube el lote nuevo y solo al final cambia el puntero. Si algo falla, se queda el anterior. Sigue: El agente de IA.
5. **Uso**
   - El agente de IA (WhatsApp): Comprueba la huella y se actualiza solo en menos de una hora.
   - Los analistas (Amazon Athena): Con un tope de cuánto puede leer cada consulta.

## En todo el sistema
- Todo como código (Terraform)
- Cifrado con llave propia (AWS KMS)
- Registro de quién leyó qué (CloudTrail)

## Por qué está hecha así
Empezamos por el dato que alguien necesitaba ya. El catálogo sirvió desde el primer día, y las respuestas sin respaldo del agente bajaron de cerca de 20 % a 11 %.

## Qué se decidió y por qué
- **Exportar un respaldo en lugar de conectarse**: No se abrió red ni se usó contraseña. Y deja una copia.
- **Pagar por consulta, no por un clúster**: Estimamos los datos de los próximos años y eran medianos: no justificaban algo siempre prendido.
- **Solo el catálogo al inicio**: Ventas, clientes y recetas traen obligaciones legales. Lo que nadie necesita todavía no se copia.

## Qué salió mal y cómo se resolvió
- **La exportación fallaba y todo parecía bien**: Se agregó una comprobación: si no termina completa, el despliegue falla.
- **El registro se contradecía**: Una misma sustancia salía con receta y sin receta. Gana la mayoría y, si hay empate, se pide receta.
- **La misma marca, escrita de varias formas**: Se usa la forma más registrada.

## Componentes
- **Amazon S3**: Guarda los archivos originales y todas las capas.
- **Registro sanitario oficial**: Fuente pública para saber qué es cada medicamento.
- **dbt**: Transforma los datos capa por capa y corre las pruebas.
- **Amazon Athena**: Hace las consultas sin un servidor siempre encendido.
- **Apache Iceberg**: Formato de tabla que guarda las versiones anteriores.
- **AWS Glue Data Catalog**: Dice qué tablas hay y qué contiene cada una.
- **Terraform**: La infraestructura, escrita en código.

## Resultado
Quedaron más de 21,000 productos listos para consultar, y el agente de WhatsApp los usó en su piloto interno.

## Números
- **21,000+** productos listos para consultar
- **~15,000** registros sanitarios oficiales cruzados
- **21,000** productos en el catálogo publicado
- **8,000+** marcas vigiladas para que el agente no las invente
- **568 KB** lo que pesa todo el catálogo
- **15 / 15** pasos de construcción y prueba correctos

## Cómo decide si un producto pide receta
| Orden | Qué revisa | Qué contesta |
|---|---|---|
| 1 | Si el origen lo marca como antibiótico | Con receta |
| 2 | Si es inyectable | Con receta |
| 3 | La marca, en el registro oficial | Lo que diga la mayoría de sus registros |
| 4 | La sustancia, si la marca no alcanza | Lo que diga la mayoría de los registros |
| 5 | Un empate entre registros | Con receta |
| 6 | No hay ningún dato | Queda vacío; no se adivina |

## Qué consideré y dejé fuera
| Opción | Qué ofrecía | Por qué no en ese momento |
|---|---|---|
| Consultar directo la base de origen | No hacer copias | Pedía la base siempre prendida |
| Tablas administradas (S3 Tables) | Menos mantenimiento | Chocaban con el cifrado de llave propia |
| Una base por clave (DynamoDB) | Respuestas muy rápidas | Pide la palabra exacta, y la gente escribe con errores |
| Copia continua (AWS DMS) | Datos siempre al día | El catálogo cambia poco |
| Permisos por columna (Lake Formation) | Control más fino | Todavía no había datos personales |

## Más a fondo
- **Una etiqueta, paso a paso (ejemplo inventado)**: Llega «PARACETAMOL 500 TAB C/20». El proceso busca dentro del texto las sustancias del registro oficial y encuentra paracetamol. Si no hubiera ninguna, probaría la primera palabra como marca. Después agrega la forma, si pide receta y qué regla lo dijo.
- **Cuando la fuente oficial se contradice**: Una sustancia salía 104 veces con receta y una sin receta. Tomar el primer registro que apareciera podía dar la respuesta equivocada. Por eso decide la mayoría, y cada producto guarda qué regla se usó, para que un farmacéutico lo pueda revisar.
- **Por qué no trae precios ni existencias**: El origen era una copia congelada de la operación. Los nombres de los productos seguían sirviendo, pero los precios y las existencias ya eran viejos. Publicarlos habría hecho que el agente dijera cosas falsas con seguridad, así que esas columnas no salen.
- **Seguir un dato hacia atrás**: Si una respuesta se ve rara, se puede ir hacia atrás. El catálogo publicado dice de qué lote y de qué versión del código salió. Cada fila dice su archivo y su corrida. Y el archivo original guarda su fecha y su huella, que muestra si alguien lo cambió.
- **Marcas que el agente no debe inventar**: Junto con los productos se publica una lista de más de 8,000 marcas conocidas. Si el agente menciona una que no está en el catálogo, el código lo nota y la detiene. La lista incluye también marcas registradas, no solo las que vende la cadena.
- **Qué se quedó en papel**: El diseño completo incluía copia en vivo de la operación, existencias en tiempo real, perfil de clientes y tableros. Nada de eso se construyó. Además, el proceso se corría a mano, con comandos. Con más fuentes o cambios diarios, lo siguiente sería programarlo.

## Herramientas
Amazon S3 · AWS Glue · Amazon Athena · dbt · Apache Iceberg · Terraform

## Ver también
- [[finops-dashboards-on-aws|Tableros de FinOps en AWS]]
- [[e-commerce-data-lake|Data lake de e-commerce]]
- [[sales-data-warehouse|Data warehouse de ventas]]
- [[ask-your-dashboard|Pregúntale a tu tablero]]
- [[sales-counter-copilot|Copiloto del mostrador]]
