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

## El reto
Una empresa de software de logística se enteraba de su gasto en la nube 20 o 30 días después, cuando ya era tarde para actuar.

## Qué hice
- Lideré el proyecto: la propuesta, el plan y el método.
- Partimos de los tableros abiertos de la propia AWS, en lugar de hacerlos desde cero.
- Diseñamos cómo juntar el gasto de 3 cuentas en un solo lugar.
- Decidí que ese lugar fuera una cuenta del propio cliente, así la solución es suya aunque cambie de proveedor.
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

## Lo que aprendí
Hay que ensayar en casa antes de pedirle accesos al cliente.

## Más a fondo
- **La fuente**: el Cost and Usage Report en su versión 2.0, que trae el gasto recurso por recurso. Glue lo ordena, Athena lo consulta y QuickSight lo muestra.
- **La decisión difícil**: dónde vive la solución. Si se queda en la cuenta del proveedor que factura, el cliente la pierde al cambiar de proveedor. Por eso va en una cuenta del cliente.
- **Qué haría distinto**: confirmar desde la primera plática quién es dueño de la facturación, porque de ahí salen los permisos.

## Herramientas
FinOps · AWS Glue · Amazon Athena · Amazon QuickSight

## Ver también
- [[e-commerce-data-lake|Data lake de e-commerce]]
- [[pharmacy-data-platform|Plataforma de datos para farmacias]]
- [[sales-data-warehouse|Data warehouse de ventas]]
- [[ask-your-dashboard|Pregúntale a tu tablero]]
- [[sales-counter-copilot|Copiloto del mostrador]]
