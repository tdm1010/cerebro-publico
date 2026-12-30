---
id: e-commerce-data-lake
tipo: proyecto
titulo: Data lake de e-commerce
resumen: De reportes a mano a una sola verdad
origen: pagina
---

# Data lake de e-commerce

## Qué es
Una empresa de e-commerce B2B tenía sus datos en tres sistemas y cada reporte contaba algo distinto. Lideré el proyecto que los juntó en un data lake que se carga solo. Fechas: 2025 – 2026.

## Ficha
- **Mercado**: Comercio electrónico entre empresas
- **Empresa**: Una empresa que vende en línea a otros negocios
- **Hasta dónde llegó**: Construido y entregado
- **Mi papel**: Lideré el proyecto; el código lo escribió un desarrollador del equipo
- **Tamaño**: 3 sistemas, 3 formas de cargar y un solo modelo de ventas
- **A quién le sirve**: Cualquier empresa con la venta repartida entre app, base y CRM

## El reto
Una empresa de e-commerce B2B tenía sus datos en tres sistemas. Los reportes se armaban a mano y cada uno contaba algo distinto.

## Qué hice
- Lideré el proyecto.
- Conectamos la app, su base de datos y el CRM, el sistema donde se atiende a los clientes.
- Ordenamos los datos en tres capas: crudos, limpios y listos para analizar.
- Conservamos los tableros que el equipo ya usaba.

## Arquitectura, paso a paso
1. **Tres sistemas**
   - La app de ventas (App sin código): Sus columnas traían nombres en clave que cambiaban. Un diccionario los regresa a nombres legibles. Sigue: Pide página por página.
   - Su base de datos (MySQL): Donde viven pedidos y productos. Sigue: Copia lo que cambió.
   - Atención a clientes (CRM): Contactos, empresas y negocios. Sigue: Conector listo.
2. **Cada uno a su manera**
   - Pide página por página (AWS Lambda): Dos veces al día. Controla cuántas peticiones van a la vez, reintenta y avisa por correo. Sigue: Tal como llegó.
   - Copia lo que cambió (AWS DMS): Primero todo, y después solo los cambios. Sigue: Tal como llegó.
   - Conector listo (Amazon AppFlow): Una vez al día, lo que cambió en las últimas 24 horas. Sigue: Tal como llegó.
3. **Limpiar y unir**
   - Tal como llegó (Amazon S3): Se guarda el original, para poder procesarlo de nuevo. Sigue: Sin duplicados.
   - Sin duplicados (AWS Glue + Iceberg): Iceberg permite actualizar una fila y agregar columnas sin empezar de cero. Sigue: Un modelo de ventas.
4. **Una sola verdad**
   - Un modelo de ventas (Iceberg): Las tres fuentes cuentan lo mismo. Sigue: Consultas.
5. **Uso**
   - Consultas (Amazon Athena): Se paga por consulta. No hay servidor que cuidar. Sigue: Los tableros que ya conocían.
   - Los tableros que ya conocían (Metabase): El equipo no tuvo que aprender otra herramienta.

## En todo el sistema
- Cada cambio se instala solo (CodePipeline)
- Permisos sobre los datos (Lake Formation)
- Correo cuando una carga termina o falla

## Por qué está hecha así
Una herramienta por fuente en lugar de una para todo: cada sistema entrega sus datos de forma distinta.

## Qué se decidió y por qué
- **Una herramienta por fuente**: Una función pequeña para la app, una copia de cambios para la base y un conector para el CRM.
- **Pagar por consulta**: No hay un clúster que mantener prendido.
- **Separar a quien crea de quien instala**: Los permisos altos se usan una sola vez. Después, cada cambio entra con permisos acotados.

## Qué salió mal y cómo se resolvió
- **Columnas con nombres en clave**: Y cambiaban. Se hizo una utilidad que lee la estructura y les regresa su nombre legible.
- **Fallaba aun con los permisos correctos**: Faltaba el permiso en la segunda capa, la de los datos. No basta con tener uno.
- **Horarios corridos**: Por la zona horaria del programador. Ahora está escrita.

## Componentes
- **Amazon S3**: Guarda las tres capas de datos.
- **AWS Glue**: Carga y limpia los datos de forma automática.
- **Amazon Athena**: Consulta los datos sin montar un servidor.
- **Metabase**: Los tableros que el equipo ya conocía.

## Resultado
Una sola versión de la verdad, que se carga sola.

## Números
- **1,000** registros por página que se piden a la app
- **2** cargas al día de la app
- **24 h** de cambios trae el CRM en cada carga

## Qué pasa cuando algo falla
| Qué falla | Qué hace el sistema | ¿Entra una persona? |
|---|---|---|
| Una carga de la app | Revisa que llegó el archivo y reintenta | Solo si el correo avisa que falló |
| Un paso de la capa limpia | Reintenta un número limitado de veces | Si se acaban los reintentos |
| Una instalación a medias | La detecta, la borra y la crea otra vez | No |
| Un error en los scripts de instalación | Se detiene en el primero | Sí, para corregirlo |
| Un cambio de estructura en la base | La copia puede dejar de servir | Sí, para volver a crear la copia |

## Quién puede hacer qué
| Quién | Qué puede hacer | Qué no puede hacer |
|---|---|---|
| El administrador | Crear roles, secretos y conexiones, una vez | No hace falta en cada cambio |
| El instalador | Instalar cambios dentro de este proyecto | Tocar otros proyectos o regiones |
| Los procesos de limpieza | Leer y escribir las capas de datos | Entrar sin permiso sobre los datos |
| Los tableros | Consultar los datos finales | Cambiar los datos |

## Más a fondo
- **El camino de una venta**: El cliente está en el CRM, el pedido en la base y el seguimiento en la app. Cada parte llega por su lado y se guarda como vino. Luego se arreglan los nombres, se quitan duplicados y, al final, las tres partes se unen en un renglón que significa lo mismo para todos.
- **Cómo sabe en dónde se quedó**: El proceso que llena la capa limpia guarda una marca de lo último que procesó. En la siguiente corrida busca cambios desde ahí, respeta el orden entre tablas y al terminar mueve la marca. Su nombre técnico es watermark, o marca de agua.
- **De mil en mil**: La app no entrega una tabla completa de golpe. Una función pide páginas de 1,000 registros, las comprime y las guarda. Otra decide qué tablas van y cuántas corren a la vez. Las tablas grandes de la app siguen su propio camino porque vienen en otro formato.
- **Lo que no valía la pena traer**: La app también guarda tablas de registro interno que no dicen nada de las ventas. Se dejaron fuera con una lista escrita de tablas. Traer todo parece más seguro, pero cuesta tiempo en cada carga y llena el lago de datos que nadie va a pedir.
- **Lo que no llega al instante**: La app se carga en la mañana y en la tarde, y el CRM una vez al día. Una venta de mediodía aparece después en los tableros. Eso alcanza para analizar ventas, no para atender un pedido. Si hiciera falta, esa parte pediría otro camino.
- **Qué quedó fuera**: Todavía no hay reglas automáticas que revisen la calidad de los datos entre una capa y otra. La carga dice si terminó, no si una cifra tiene sentido. Tampoco hay una medición del tiempo que ahorró el negocio, así que no damos un número.

## Herramientas
Amazon S3 · AWS Glue · Athena · Metabase

## Ver también
- [[finops-dashboards-on-aws|Tableros de FinOps en AWS]]
- [[pharmacy-data-platform|Plataforma de datos para farmacias]]
- [[sales-data-warehouse|Data warehouse de ventas]]
- [[ask-your-dashboard|Pregúntale a tu tablero]]
- [[sales-counter-copilot|Copiloto del mostrador]]
