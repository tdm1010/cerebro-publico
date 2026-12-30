---
id: finops-dashboards-on-aws
tipo: proyecto
titulo: Tableros de FinOps en AWS
resumen: Meta: ver el gasto en menos de un día
origen: pagina
---

# Tableros de FinOps en AWS

## Qué es
Una empresa de software de logística se enteraba de su gasto en la nube 20 o 30 días después. Lideré el plan y los tableros para verlo en menos de 24 horas. La solución funcionó en un ambiente de prueba. Fechas: 2026.

## Ficha
- **Mercado**: Software de logística
- **Empresa**: Una empresa de software de logística
- **Hasta dónde llegó**: Funcionó en un ambiente de prueba
- **Mi papel**: Lideré el plan y los tableros
- **Tamaño**: 3 tableros oficiales de AWS y uno para la dirección
- **A quién le sirve**: Empresas con varias cuentas de AWS y una factura que nadie sabe explicar

## El reto
Una empresa de software de logística se enteraba de su gasto en la nube 20 o 30 días después, cuando ya era tarde para actuar.

## Qué hice
- Lideré el proyecto: la propuesta, el plan y el método.
- Partimos de los tableros abiertos de la propia AWS, en lugar de hacerlos desde cero.
- Diseñamos cómo juntar el gasto de 3 cuentas en un solo lugar.
- Ese lugar se planeó como una cuenta del propio cliente, así la solución es suya aunque cambie de proveedor.
- Lo ensayamos primero en un ambiente de prueba, con todo y permisos y costos.

## Arquitectura, paso a paso
1. **Las cuentas**
   - Varias cuentas de AWS: Cada una gasta por su lado y nadie ve el total hasta fin de mes. Sigue: Cada cargo, cada día.
2. **El detalle**
   - Cada cargo, cada día (AWS Data Exports): El detalle oficial de la factura: qué recurso, cuánto y con qué descuento. Sigue: En un solo lugar.
   - En un solo lugar (Amazon S3): Solo el servicio de exportación y esas cuentas pueden escribir ahí. Sigue: Reconoce las tablas.
3. **Orden**
   - Reconoce las tablas (AWS Glue): Una vez al día reconoce lo nuevo. Sigue: Las preguntas, en SQL.
   - Las preguntas, en SQL (Amazon Athena): Vistas del marco oficial de AWS, en lugar de inventarlas. Sigue: El equipo técnico, La dirección.
4. **Para decidir**
   - El equipo técnico (QuickSight): Qué recurso subió y por qué.
   - La dirección (Cinco preguntas): Gasto del mes, ahorro, antes y después de impuestos, uso real y servicios principales.

## En todo el sistema
- Un solo acceso, sin llaves guardadas (IAM Identity Center)
- Desplegar, validar y quitar, con scripts (CloudFormation)

## Por qué está hecha así
Primero ensayamos en una cuenta propia. Ahí salieron los errores de permisos, y no en la del cliente.

## Qué se decidió y por qué
- **Los tableros oficiales de AWS**: Los mantiene AWS. El esfuerzo se va en entender el gasto, no en dibujar gráficas.
- **Ensayar en una cuenta propia**: Los errores de permisos salieron en casa y no en la cuenta del cliente.
- **No prometer tiempo real**: AWS tarda cerca de un día en asentar el gasto. Prometer más habría sido falso.

## Qué salió mal y cómo se resolvió
- **No había historia**: El detalle empieza el día en que se activa. Para lo anterior hay otra fuente, con menos detalle.
- **El tablero costaba más que lo que vigilaba**: En la cuenta de pruebas, al acabar el periodo gratis. Se apagó, y de ahí salió el correo diario.
- **El despliegue se atoraba**: Faltaba un permiso para una ruta. Se agregó, sin dar acceso de administrador.

## Componentes
- **AWS Cost and Usage Report**: El detalle de lo que gasta cada servicio, recurso por recurso.
- **Amazon S3**: Reúne los reportes de todas las cuentas.
- **AWS Glue**: Ordena los reportes en tablas.
- **Amazon Athena**: Permite preguntar por el gasto con SQL.
- **Amazon QuickSight**: Lo muestra con los Cloud Intelligence Dashboards.

## Resultado
La solución funcionó en un ambiente de prueba. La meta: ver el gasto en menos de 24 horas.

## Números
- **3** tableros oficiales de AWS funcionando en la prueba
- **15 min** límite inicial de cada proceso, en el diseño

## Lo que aprendí
Hay que ensayar en casa antes de pedirle accesos al cliente.

## Tres lugares para guardar los datos
| Lugar | A favor | En contra |
|---|---|---|
| La cuenta del proveedor que factura | Ve la factura completa | El cliente la pierde al cambiar de proveedor |
| La cuenta de red del cliente | Ya era del cliente | El cliente definió otra como su cuenta principal |
| La cuenta de producción del cliente | El cliente conserva datos y tableros | Algunos descuentos pueden llegar incompletos |

## Qué explica cada fuente
| Fuente | Qué dice | Qué deja fuera |
|---|---|---|
| Cost Explorer | Gasto por día, con 12 meses de historia | El detalle de cada recurso |
| Alertas de presupuesto | Que se pasó el límite | Por qué pasó |
| La exportación detallada | Cada cargo, recurso y descuento | Lo anterior al día en que se activó |

## Más a fondo
- **La fuente**: el Cost and Usage Report en su versión 2.0, que trae el gasto recurso por recurso. Glue lo ordena, Athena lo consulta y QuickSight lo muestra.
- **La decisión difícil**: dónde vive la solución. Si se queda en la cuenta del proveedor que factura, el cliente la pierde al cambiar de proveedor. Por eso va en una cuenta del cliente.
- **Qué haría distinto**: confirmar desde la primera plática quién es dueño de la facturación, porque de ahí salen los permisos.
- **El caso que explica la necesidad**: Una máquina de pruebas que se quedaba prendida el fin de semana se descubría hasta que llegaba la factura. Una alerta de presupuesto dice que el gasto subió, pero no cuál máquina fue. Con la exportación detallada, esa máquina aparece con su propio cargo al actualizar los datos.
- **Por qué corre de madrugada**: El plan era ordenar los datos entre las 2 y las 3 de la mañana. AWS necesita tiempo para asentar los cargos del día anterior, y la gente ve el tablero al empezar a trabajar. Correrlo varias veces al día costaría más y mostraría casi lo mismo.
- **Un freno para procesos atorados**: Al cliente le preocupaba que un proceso se atorara y siguiera cobrando. El diseño empieza con un límite de 15 minutos. Cuando ya hay corridas reales que medir, el límite pasa a una vez y media el promedio: cabe un día lento y se detiene uno atorado.
- **Tres carpetas, en orden**: La entrega quedó en tres carpetas numeradas: permisos, exportación de datos y tableros. Cada una se instala, se revisa y se quita por separado. Quitar los tableros no borra los datos del gasto, y el servicio de tableros pide una confirmación explícita porque cobra cada mes.
- **Lo que se dejó fuera a propósito**: Un primer borrador llevaba varias capas de datos, un orquestador y tablas que aceptan cambios. Se descartó porque el gasto llega una vez al día y solo se lee. Un proceso diario y vistas en SQL contestaban las mismas preguntas con menos piezas que cuidar.
- **Lo que la prueba no pudo demostrar**: La cuenta de prueba no tenía planes de ahorro ni créditos, así que esas partes del tablero salían en cero. Funcionaban, pero nadie las vio con datos reales. Esa revisión quedó para la cuenta del cliente, donde sí hay descuentos y pueden depender de quién paga la factura.

## Herramientas
FinOps · AWS Glue · Amazon Athena · Amazon QuickSight

## Ver también
- [[e-commerce-data-lake|Data lake de e-commerce]]
- [[pharmacy-data-platform|Plataforma de datos para farmacias]]
- [[sales-data-warehouse|Data warehouse de ventas]]
- [[ask-your-dashboard|Pregúntale a tu tablero]]
- [[sales-counter-copilot|Copiloto del mostrador]]
