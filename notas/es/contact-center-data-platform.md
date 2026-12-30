---
id: contact-center-data-platform
tipo: proyecto
titulo: Plataforma de datos para contact center
resumen: Todas las campañas, con los mismos números
claves: contact, center, call, center, llamadas, calls, telephony, telefonia, campaigns, campanas, quicksight, dms, cdc, iceberg, multicliente
origen: pagina
---

# Plataforma de datos para contact center

## Qué es
Un contact center atiende a muchos clientes y sus datos estaban repartidos en varias bases. Lideré la plataforma que los junta dos veces al día y los muestra en tableros. Está en uso. Fechas: 2026.

## Ficha
- **Mercado**: Contact centers
- **Empresa**: Un contact center que atiende a muchas empresas
- **Hasta dónde llegó**: En producción
- **Mi papel**: Lo lideré; el código lo escribió el equipo
- **Tamaño**: 4 bases de datos, 5 procesos, dos corridas al día
- **A quién le sirve**: Operaciones donde los reportes frenan el sistema con el que trabajan

## El reto
No había un solo lugar para los datos, y un intento anterior se había detenido por su costo.

## Qué hice
- Lideré el proyecto. El código lo escribió el equipo.
- Elegimos servicios que se pagan por uso, en lugar de un almacén siempre prendido.
- Copiamos solo lo que cambia en cada base, en lugar de volver a cargar todo.
- Generamos los tableros con código, para que todos salgan iguales.

## Arquitectura, paso a paso
1. **Cuatro fuentes**
   - Llamadas y campañas (Aurora PostgreSQL): Tres bases, con un espacio para cada cliente. Sigue: Copia una vez y luego lo que cambia.
   - La actividad de los agentes (DocumentDB): Minuto a minuto, en otro tipo de base. Sigue: Copia una vez y luego lo que cambia.
2. **Solo los cambios**
   - Copia una vez y luego lo que cambia (AWS DMS): Lee el registro de cambios, así no frena las llamadas. Sigue: Tal como llegó.
   - Tal como llegó (Amazon S3): El original se guarda por si hay que rehacer algo. Sigue: Une sin duplicar.
3. **Dos veces al día**
   - Une sin duplicar (Glue + PySpark): Avanza solo si todo se escribió bien. Si falla, ese lote se repite y no se pierde nada. Sigue: Tablas confiables.
   - Tablas confiables (Apache Iceberg): Aceptan altas, cambios y bajas. Sigue: Las reglas, en un lugar.
4. **Para decidir**
   - Las reglas, en un lugar (Amazon Athena): Qué cuenta como «llamada contestada» se define una sola vez. Sigue: Un tablero por cliente.
   - Un tablero por cliente (QuickSight): Generados con código, unos 100 cálculos cada uno. No a mano.

## En todo el sistema
- Todo como código (Terraform)
- Comparado celda por celda con el reporte de antes
- Red privada y permisos acotados (VPC + IAM)

## Por qué está hecha así
Un almacén siempre prendido ya se había cancelado por su costo. Este solo se paga cuando corre.

## Qué se decidió y por qué
- **Dos veces al día, no en tiempo real**: Bastaba para llevar la operación, y cuesta mucho menos.
- **Tablas que aceptan cambios**: Una llamada se corrige o se borra en su origen, y aquí también.
- **Avanzar solo si terminó bien**: Si un lote falla, se repite. No se pierde nada.

## Qué salió mal y cómo se resolvió
- **Un proceso decía «éxito» sin haber escrito nada**: Ahora distingue «no pude leer» de «venía vacío».
- **Dos tableros se quedaron sin datos**: Por una regla de seguridad que también aplicaba a quien no tenía etiqueta. Se regresó y se cambió la forma de filtrar.
- **Miles de archivos pequeños**: Leerlos uno por uno era lento. Se agruparon en lotes más grandes.
- **Dos definiciones de «contactado»**: El negocio lo tiene que definir antes que el código. Se acordó y quedó escrito en un solo lugar.

## Resultado
Los seis hitos se entregaron y se aceptaron. Antes de cambiar, comparamos los números celda por celda con el reporte que ya usaban.

## Números
- **4** bases de datos copiadas de forma continua
- **391** corridas sin estado de falla, en el informe de cierre
- **2** actualizaciones al día

## Lo que aprendí
Un proceso que dice «éxito» puede no haber escrito nada. Hay que revisar el dato, no solo el estado.

## Cómo se calcula cada indicador
| Indicador | Qué cuenta | Entre |
|---|---|---|
| Atención | Llamadas contestadas | Todas las entrantes |
| Abandono | Llamadas abandonadas más perdidas | Todas las entrantes |
| Nivel de servicio | Contestadas dentro del límite de la campaña | Todas las entrantes |
| Contactabilidad | Contestadas que duran más de 10 segundos | Todas las salientes |
| Resolución al primer contacto | Contactos con una sola llamada en 24 horas | Todas las llamadas |

## Qué hace el proceso si algo falla
| Situación | Qué hace |
|---|---|
| Otra corrida usa la misma tabla | No la toca; el candado vence en una hora |
| La tabla debería existir y no está | La carga otra vez desde el principio |
| El mismo registro llega dos veces | Deja solo uno, según su clave |
| Un registro no pasa la revisión | Se aparta para revisarlo |
| La corrida falla a la mitad | No mueve la marca, así que se repite |

## Más a fondo
- **Una corrida, paso a paso**: El proceso busca archivos nuevos y pone un candado en cada tabla. Lee la marca que dice dónde se quedó, toma lo que llegó después y aplica bajas, cambios y altas. Solo entonces mueve la marca. Una hora después de que arranca, los tableros cargan los datos nuevos.
- **Por qué se partió en dos**: Primero fueron las fuentes, la copia y las tablas ordenadas. Los tableros esperaron, porque el negocio todavía no definía todos sus indicadores. El equipo prefirió parar antes que hacer gráficas con reglas que podían cambiar. Ya con las definiciones acordadas siguieron las vistas, la automatización y los tableros.
- **Qué cuenta como contactar a alguien**: Una llamada que contestan y cuelgan enseguida no es un contacto. La regla acordada cuenta las llamadas salientes que se contestaron y duraron más de 10 segundos, entre todas las salientes. Cambiar esos 10 segundos cambiaría el resultado, así que la regla está escrita en un solo lugar.
- **Cómo se revisaron los números**: Se eligió un cliente y un mes completo, y cada celda del tablero nuevo se comparó con el reporte que ya se usaba. Los totales coincidieron. Algunas cifras por agente pueden variar, y eso quedó escrito. Desde entonces, un cambio que mueve un número ya revisado se trata como error.
- **Cinco procesos, un solo programa**: Los cinco procesos corren el mismo programa con ajustes distintos: qué fuente leer, qué tablas y qué clave usar. Un arreglo se hace una vez y les llega a todos. A cambio, un cambio tiene que probarse con todas las fuentes antes de salir.
- **Cómo se publica un tablero**: Un script revisa primero la definición sin tocar nada. Si está bien, crea el borrador, lo vuelve plantilla y de ahí publica el tablero. Al final una persona lo abre y lo mira, porque una gráfica puede ser válida y aun así mostrar algo equivocado.

## Herramientas
AWS DMS · AWS Glue · PySpark · Apache Iceberg · Amazon Athena · Amazon QuickSight · Terraform

## Ver también
- [[usdm-clinical-study-pipeline|Pipeline de estudios clínicos USDM]]
- [[smart-meter-lakehouse|Lakehouse de medidores inteligentes]]
- [[global-financial-lakehouse|Lakehouse financiero global]]
- [[electricity-market-data-automation|Automatización de datos del mercado eléctrico]]
- [[one-version-of-the-truth|Una sola versión de la verdad]]
