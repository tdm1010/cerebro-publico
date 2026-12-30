---
id: orderly-platform-shutdown
tipo: proyecto
titulo: Cierre ordenado de una plataforma
resumen: Respaldar, verificar, apagar y al final borrar
claves: closing, cierre, cerrar, shut, down, apagar, decommission, offboarding, backup, respaldo, archive, archivo, handover, entrega
origen: pagina
---

# Cierre ordenado de una plataforma

## Qué es
Al terminar un proyecto había que entregar el código, conservar los datos y dejar de pagar. Lo hice en días: cada tabla se comparó con su copia antes de apagar algo. Fechas: 2026.

## El reto
Apagar es fácil. Lo difícil es no perder datos, no dejar a las visitas frente a un error y no dejar algo cobrando.

## Qué hice
- Hice el inventario, el plan, los respaldos, la verificación y las bajas en AWS.
- Pasé los datos a un formato abierto que se consulta sin un servidor prendido.
- Conté las filas de los dos lados, tabla por tabla.
- Quité la infraestructura en orden, con el mismo código que la creó.

## Arquitectura, paso a paso
1. **Hacer inventario**
   - Qué hay y de quién es: Código, nube, dominio, correo y mensajería. Sigue: El código.
2. **Respaldar**
   - El código (Git): Copia completa de cada repositorio, verificada antes de entregarla. Sigue: Los datos.
   - Los datos (RDS → Parquet): Pasan a un formato abierto que se sigue consultando sin un servidor prendido. Sigue: Fila por fila.
3. **Verificar**
   - Fila por fila (Amazon Athena): 45 de 45 tablas coincidieron entre el original y la copia. Sigue: Primero, las visitas.
4. **Apagar**
   - Primero, las visitas (DNS): La dirección cambia antes de apagar el servidor, para que nadie vea un error. Sigue: Después, en orden.
   - Después, en orden (Terraform): De lo que depende a lo que sostiene. Al revés, se rompe. Sigue: Un archivo que se consulta.
5. **Lo que queda**
   - Un archivo que se consulta (S3 + Athena): Cuesta unos dólares al mes y los datos siguen ahí.

## Por qué está hecha así
Respaldar, verificar, apagar y al final borrar. Todo paso antes del último se puede deshacer.

## Qué se decidió y por qué
- **Cambiar la dirección antes de apagar**: Para que ninguna visita se encuentre un error.
- **Quitar con código, no a mano**: A mano, siempre se queda algo prendido.

## Qué salió mal y cómo se resolvió
- **Apagamos un servidor y apareció otro**: El sistema lo repuso, como estaba diseñado. Hubo que poner en cero la cantidad de servidores.
- **Todo depende de algo**: El sitio leía datos de la base. Eso obligó al orden: primero el sitio, luego los datos y al final la cuenta.

## Resultado
45 de 45 tablas coincidieron. El archivo se puede seguir consultando y cuesta unos dólares al mes.

## Números
- **45 / 45** tablas verificadas

## Lo que aprendí
La salida se planea desde el inicio: de quién es, quién tiene acceso y en qué formato se entrega.

## Herramientas
Terraform · Amazon RDS · Amazon S3 · AWS Glue · Amazon Athena

## Ver también
- [[data-architecture-for-biopharma|Arquitectura de datos para biofarma]]
- [[data-lake-assessment-for-energy|Assessment de data lake para energía]]
- [[ml-platform-for-virus-images|Plataforma de ML para imágenes de virus]]
- [[point-of-sale-that-works-offline|Punto de venta que funciona sin internet]]
- [[stock-referee|Árbitro del inventario]]
- [[every-channel-one-case|Todos los canales, un solo expediente]]
