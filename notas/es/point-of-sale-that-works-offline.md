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
Una cadena de farmacias quería un sistema propio para sus tiendas, con control central. Diseñé la arquitectura para que cada tienda venda aunque no haya internet y la nube coordine. Es un diseño: no se construyó. Fechas: 2026.

## El reto
Cambiar algo significaba ir tienda por tienda. Y una farmacia no puede dejar de vender porque se cayó internet.

## Qué hice
- Escribí la arquitectura, la investigación y el plan de migración.
- Puse un servidor local en cada tienda, para que dos cajas no vendan la misma última pieza.
- Diseñé la actualización por grupos: primero una prueba, luego pocas tiendas y después todas.
- Planeé una migración gradual, tienda por tienda, con los dos sistemas trabajando a la vez.

## Arquitectura, paso a paso
Es un diseño: no se construyó.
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
Terminó en una arquitectura, un plan y una estimación. Siete sesiones con quienes operan el sistema actual tumbaron varios de mis supuestos antes de escribir código.

## Lo que aprendí
Una sincronización que falla en silencio es peor que una que se detiene.

## Herramientas
.NET · SQLite · Litestream · Aurora PostgreSQL · Amazon EventBridge · Apache Iceberg

## Ver también
- [[data-architecture-for-biopharma|Arquitectura de datos para biofarma]]
- [[data-lake-assessment-for-energy|Assessment de data lake para energía]]
- [[ml-platform-for-virus-images|Plataforma de ML para imágenes de virus]]
- [[orderly-platform-shutdown|Cierre ordenado de una plataforma]]
- [[stock-referee|Árbitro del inventario]]
- [[every-channel-one-case|Todos los canales, un solo expediente]]
