---
id: point-of-sale-that-works-offline
tipo: proyecto
titulo: Punto de venta que funciona sin internet
resumen: Un diseño: la venta nunca espera a la nube
claves: erp, pos, point, of, sale, punto, de, venta, offline, sin, internet, pharmacy, farmacia, tienda, sucursal, sqlite, cash, register, caja
origen: pagina
---

# Punto de venta que funciona sin internet

## Qué es
Una cadena de farmacias quería un sistema propio para sus tiendas, con control central. Diseñé la arquitectura para que cada tienda pueda vender aunque no haya internet y la nube coordine. Fechas: 2026.

## Ficha
- **Mercado**: Farmacias
- **Empresa**: Una cadena de farmacias que quería un sistema propio en sus tiendas
- **Tipo de trabajo**: Diseño de arquitectura
- **Mi papel**: Diseñé la arquitectura
- **Tamaño**: 7 sesiones con quienes operan el sistema actual y un plan de 244 tareas en 15 hitos
- **A quién le sirve**: Cualquier cadena de tiendas que no puede dejar de cobrar si se cae internet

## El reto
Cambiar algo significaba ir tienda por tienda. Y una farmacia no puede dejar de vender porque se cayó internet.

## Qué hice
- Escribí la arquitectura, la investigación y el plan de migración.
- Puse un servidor local en cada tienda, para que dos cajas no vendan la misma última pieza.
- Diseñé la actualización por grupos: primero una prueba, luego pocas tiendas y después todas.
- Planeé una migración gradual, tienda por tienda, con los dos sistemas trabajando a la vez.

## Arquitectura, paso a paso
Es un diseño de arquitectura.
1. **En la tienda**
   - Las cajas (Venden sin internet): Una venta nunca espera a la nube. Sigue: Un servidor local.
   - Un servidor local (.NET + SQLite): Para que dos cajas no vendan la misma última pieza. Sigue: Lista de pendientes, Respaldo continuo.
2. **Cuando hay conexión**
   - Lista de pendientes (En orden): Cada venta se envía cuando vuelve la conexión. Si algo falla, se detiene y avisa. Sigue: La base central.
   - Respaldo continuo (Litestream + S3): Si se descompone el equipo de la tienda, casi no se pierde nada.
3. **Central**
   - La base central (Aurora PostgreSQL): Los catálogos y precios se cambian solo aquí. Así no hay conflictos. Sigue: Reportes, Actualiza por anillos.
   - Reportes (Iceberg + dbt): El análisis no frena la venta.
4. **Cientos de equipos**
   - Actualiza por anillos (Intune): Primero una prueba, luego pocas tiendas y después todas.

## Por qué está hecha así
La nube coordina, pero no autoriza cada venta. Una tienda no puede parar porque se cayó internet.

## Qué se decidió y por qué
- **Un servidor en cada tienda**: El riesgo aceptado: si falla, afecta a toda la tienda. Se compensa con batería y respaldo continuo.
- **La tienda nunca cambia los catálogos**: Así no hay choques al sincronizar.
- **Comprar la facturación y la terminal**: No todo conviene construirlo.

## Resultado
Una arquitectura, un plan de migración por etapas y una estimación. Siete sesiones con quienes operan el sistema actual corrigieron varios de mis supuestos, y el diseño cambió con ellas.

## Números
- **7** sesiones con quienes operan el sistema
- **244** tareas en el plan, 37 sin estimar
- **7.5 GB** la base central, más chica de lo esperado

## Lo que aprendí
Una sincronización que falla en silencio es peor que una que se detiene.

## Lo que creíamos y lo que encontramos
| Lo que suponía el diseño | Lo que encontramos | Qué cambió |
|---|---|---|
| La factura sale con la venta | El cliente la pide después | Un portal de facturación aparte |
| El administrador de equipos ya estaba pagado | No lo estaba | Revisar la herramienta y su costo |
| Había una terminal bancaria conectada | No había | Integrarla pasó a ser trabajo nuevo |
| Había que limpiar los datos de clientes | No se identificaba a quien compra | Primero capturarlos, con permiso |
| Mover inventario era una sola tarea | Era un módulo completo | Cinco funciones prioritarias |

## Las dos arquitecturas en la mesa
| Pregunta | Programa instalado | Aplicación web |
|---|---|---|
| ¿Dónde guarda la venta? | En el servidor de la tienda | En el navegador o en un servidor local |
| ¿Cómo se actualiza? | Equipo por equipo, por grupos | Desde un servidor central |
| ¿En qué corre? | Windows | Windows, Linux o tabletas |
| ¿Y la impresora y el lector? | Acceso directo | Se puede, pero había que probarlo |
| ¿Dos cajas comparten inventario? | Sí, por el servidor local | Sin resolver si no hay servidor local |

## Más a fondo
- **Una venta sin internet, paso a paso**: La caja cobra y el servidor de la tienda guarda la venta ahí mismo. También la anota en una lista de pendientes. El cliente se va con su ticket. Cuando vuelve la conexión, la lista se envía en orden, y cada venta lleva una clave para que un reintento no la cuente doble.
- **Sin internet y sin luz no es lo mismo**: Para la falta de internet basta con guardar local: la meta del diseño es aguantar hasta un mes. Contra un apagón, el programa no puede solo. Hace falta una batería y una base que no se dañe si se apaga a media venta.
- **El cambio, en cuatro etapas**: Primero, copiar los datos actuales sin tocar nada. Segundo, ordenarlos en un modelo propio. Tercero, mantener esa copia siempre al día. Cuarto, tienda por tienda, usar los dos sistemas a la vez y compararlos. Solo la última etapa toca la operación, y se podía deshacer.
- **Una estimación que no inventa**: Compras pasó de 9 a 23 tareas cuando vimos cómo funcionaba de verdad. Por eso, de las 244 tareas del plan, 37 se marcaron sin número: salieron en las sesiones y primero había que conocerlas mejor. Es preferible decirlo que inventar una estimación.
- **La nube era la parte fácil**: La base central era pequeña: 7.5 GB, y unos 5 útiles. Lo difícil estaba en las tiendas: saber qué versión tiene cada equipo, actualizarlo sin parar la venta y recuperar sus datos si se quema un disco.
- **La versión web, y qué tiene que resolver**: La gente que opera el sistema actual propuso una versión web, y en la última sesión el grupo se inclinó por ella. El diseño deja escrita la pregunta que esa versión tiene que resolver primero: cómo comparten la última pieza dos cajas de la misma tienda si cada una guarda en su propio navegador.

## Herramientas
.NET · SQLite · Litestream · Aurora PostgreSQL · Amazon EventBridge · Apache Iceberg

## Ver también
- [[data-architecture-for-biopharma|Arquitectura de datos para biofarma]]
- [[data-lake-assessment-for-energy|Assessment de data lake para energía]]
- [[ml-platform-for-virus-images|Plataforma de ML para imágenes de virus]]
- [[orderly-platform-shutdown|Cierre ordenado de una plataforma]]
- [[stock-referee|Árbitro del inventario]]
- [[every-channel-one-case|Todos los canales, un solo expediente]]
