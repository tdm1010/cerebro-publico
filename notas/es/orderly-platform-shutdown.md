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
Al terminar un proyecto había que entregar el código, conservar los datos y dejar de pagar. Lo hice en días, y comparé la base principal con su copia, tabla por tabla, antes de apagarla. Fechas: 2026.

## Ficha
- **Mercado**: Operación en la nube
- **Empresa**: Una empresa con un sitio web, dos bases de datos y un agente de IA en la nube
- **Hasta dónde llegó**: Hecho y verificado
- **Mi papel**: Hice el inventario, los respaldos, la verificación y las bajas
- **Tamaño**: 2 bases con 75 tablas y 1.8 millones de filas, 6 repositorios de código y 475 archivos, en 4 días
- **A quién le sirve**: Cualquier proyecto que termina y se tiene que entregar sin perder nada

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
- **1.8 M** filas que coincidieron, tabla por tabla
- **94** recursos quitados con código de la cuenta cerrada
- **5 → 1** llaves de cifrado que quedaron
- **90** días en que se podía reabrir la cuenta

## Lo que aprendí
La salida se planea desde el inicio: de quién es, quién tiene acceso y en qué formato se entrega.

## Qué se revisó antes de borrar
| Qué | Cómo se revisó | Resultado |
|---|---|---|
| Base principal | Filas contadas en el original y la copia | 45 de 45 tablas, 1.8 millones de filas |
| Base del sitio | Exportación marcada como completa | 30 tablas, sin conteo previo para comparar |
| Archivos del sitio | Cantidad y tamaño en los dos lados | 475 archivos, 221 MB, iguales |
| Código | La revisión de Git en cada respaldo | 6 de 6 repositorios, con todas sus ramas |

## Qué se apagó y en qué orden
| Paso | Qué se quitó | Por qué en ese momento |
|---|---|---|
| 1. Dirección | Las visitas regresan al sitio anterior | Para que nadie vea un error |
| 2. Sitio | 45 recursos | Leía datos de la capa de abajo |
| 3. Datos | 16 recursos | Ya nadie los usaba |
| 4. Base de la cuenta | 33 recursos | Sostenía todo lo demás |
| 5. Cuenta | La cuenta completa | Se podía reabrir durante 90 días |

## Más a fondo
- **La base sin conteo previo**: La base del sitio era privada, y nadie contó sus filas antes de exportarla. La exportación terminó completa y hay un respaldo que se puede restaurar, pero no hay un número con qué compararla. La lección es sencilla: primero se cuenta, aunque la base sea chica.
- **Un cambio pequeño que habría borrado una cuenta**: Solo había que cambiar el correo de contacto de la cuenta. Al cambiarlo en el código, la herramienta propuso borrar la cuenta y crear otra. Un seguro contra borrado lo detuvo. El correo se cambió primero por fuera, y después se igualó el código.
- **Lo que seguía cobrando sin nada prendido**: Con todo apagado, la mayor parte de la cuenta eran llaves de cifrado: había cinco y cada una cuesta cada mes. Se volvieron a cifrar más de 800 archivos en su lugar y quedó una llave. También se apagó su rotación automática, porque cada versión nueva suma un cargo.
- **En qué se convirtió cada cosa**: Las bases pasaron a archivos que se consultan solo cuando hace falta. El código pasó a su nuevo dueño con su historia. Las fotos del sitio quedaron en el archivo. El agente de IA está apagado, pero se puede volver a prender: lee archivos, así que no dependía de ninguna base.
- **Cuando la herramienta dice que falló y no falló**: El cierre de la cuenta sí se hizo, pero la herramienta siguió esperando a que desapareciera de la lista y se le acabó el tiempo. Las cuentas cerradas se siguen viendo un tiempo. Se revisó el estado directo y se sacó del código sin intentar borrarla otra vez.
- **Qué no se probó**: Hay respaldos de las dos bases y los datos se pueden leer. Pero no se ensayó una restauración completa: nadie volvió a armar todo desde cero ni le tomó el tiempo. En un sistema que tuviera que volver, haría esa prueba antes de apagar el original.

## Herramientas
Terraform · Amazon RDS · Amazon S3 · AWS Glue · Amazon Athena

## Ver también
- [[data-architecture-for-biopharma|Arquitectura de datos para biofarma]]
- [[data-lake-assessment-for-energy|Assessment de data lake para energía]]
- [[ml-platform-for-virus-images|Plataforma de ML para imágenes de virus]]
- [[point-of-sale-that-works-offline|Punto de venta que funciona sin internet]]
- [[stock-referee|Árbitro del inventario]]
- [[every-channel-one-case|Todos los canales, un solo expediente]]
