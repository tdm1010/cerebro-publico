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

## Lo que aprendí
Un proceso que dice «éxito» puede no haber escrito nada. Hay que revisar el dato, no solo el estado.

## Herramientas
AWS DMS · AWS Glue · PySpark · Apache Iceberg · Amazon Athena · Amazon QuickSight · Terraform

## Ver también
- [[usdm-clinical-study-pipeline|Pipeline de estudios clínicos USDM]]
- [[smart-meter-lakehouse|Lakehouse de medidores inteligentes]]
- [[global-financial-lakehouse|Lakehouse financiero global]]
- [[electricity-market-data-automation|Automatización de datos del mercado eléctrico]]
- [[one-version-of-the-truth|Una sola versión de la verdad]]
