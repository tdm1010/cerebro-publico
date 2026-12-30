---
id: low-cost-cloud-base-for-a-store-site
tipo: proyecto
titulo: Base de nube de bajo costo para una tienda
resumen: Un solo servidor que se vuelve a armar solo
claves: store, tienda, website, sitio, kubernetes, k3s, eks, server, servidor, cheap, barato, small, nextjs, fastapi, postgres, rds, deployment, pharmacy
origen: pagina
---

# Base de nube de bajo costo para una tienda

## Qué es
Una cadena de farmacias necesitaba un sitio propio sin pagar la infraestructura de una empresa grande. El equipo construyó la aplicación. Yo puse la base de nube, la base de datos y las reglas para instalar cambios. Fechas: 2026.

## Ficha
- **Mercado**: Farmacias
- **Empresa**: Una cadena de farmacias que necesitaba un sitio propio
- **Hasta dónde llegó**: Construido y en producción unas semanas; sin venta en línea
- **Mi papel**: Puse la base de nube, la base de datos y las reglas; el equipo construyó la aplicación
- **Tamaño**: Un servidor y una base compartida; la primera carga llevó 57 productos y 249 imágenes
- **A quién le sirve**: Cualquier sitio nuevo que todavía no tiene muchas visitas

## El reto
La primera versión usaba Kubernetes administrado. Para un solo servidor, administrarlo costaba más que el servidor.

## Qué hice
- Preparé la cuenta y la red de producción, y la base de datos compartida.
- Puse el acceso a la base sin abrirla a internet.
- Hice que los cambios se instalen sin llaves guardadas y se detengan si van a borrar algo delicado.
- El equipo pasó el sitio a un Kubernetes más ligero, en un solo servidor.

## Arquitectura, paso a paso
1. **Lo que entra**
   - Las visitas (HTTPS): Catálogo, contenido y formulario de registro. Sigue: Kubernetes ligero.
   - Cada cambio (GitHub Actions): Sin llaves guardadas. Si el plan borra algo delicado, se detiene y lo revisa una persona. Sigue: Kubernetes ligero.
2. **Un servidor pequeño**
   - Kubernetes ligero (k3s + EC2): La versión administrada costaba unos 73 dólares al mes antes de correr algo. Para un solo servidor, no tenía sentido. Sigue: La aplicación.
   - La aplicación (Next.js + FastAPI): El navegador solo habla con el sitio. La API no se expone. Sigue: Base compartida, Imágenes.
3. **Datos**
   - Base compartida (Amazon RDS): Una sola base y un espacio aparte para cada aplicación, en red privada.
   - Imágenes (Amazon S3): Privadas: las entrega la aplicación.

## En todo el sistema
- Si se pierde el servidor, otro se arma solo en unos 4 minutos (Terraform)
- Secretos guardados aparte (Secrets Manager)
- Acceso sin puertos abiertos (Session Manager)

## Por qué está hecha así
Con un solo servidor, lo caro era administrarlo. Hacer la cuenta antes cambió el diseño.

## Qué se decidió y por qué
- **Un Kubernetes ligero en un solo servidor**: A cambio, hay unos minutos de caída si falla. Para un sitio nuevo, se aceptó.
- **Un servidor desechable**: Todo lo importante vive afuera. Si se descompone, no se repara: se crea otro.

## Qué salió mal y cómo se resolvió
- **El inicio de sesión no servía sin HTTPS**: La sesión solo viaja cifrada. Tuvo que esperar al dominio con su certificado.
- **Fotos muy pesadas**: El equipo les cambió el formato y pasaron de unos 156 a 14 MB en total.

## Resultado
Quitamos el servidor a propósito y el sitio volvió solo en unos 4 minutos. Tuvo catálogo y contenido. El carrito y los pagos no se construyeron.

## Números
- **4 min** para volver solo
- **247 s** para volver solo tras perder el servidor
- **6.4 → 1.2 s** en cargar las imágenes del inicio
- **22 / 19** piezas creadas y borradas al cambiar de enfoque

## Lo que aprendí
La cuenta de costos se hace antes del primer despliegue, no después de la primera factura.

## Costos fijos que no hicieron falta
| Pieza | Precio de lista al mes | Qué se usó |
|---|---|---|
| Kubernetes administrado | Unos 73 dólares | Una versión ligera dentro del servidor |
| Salida a internet (NAT) | Unos 33 dólares | El servidor tiene su propia salida |
| Balanceador de carga | Desde 16 dólares | Una entrada dentro del servidor |
| Certificado de seguridad | Sin costo | Uno gratuito que se renueva solo |

## Cuánto tardaban las imágenes, antes y después
| Página | Antes | Después |
|---|---|---|
| Inicio (29 imágenes) | 6.4 segundos | 1.2 segundos |
| Catálogo (60 imágenes) | 6.2 segundos | 2.7 segundos |
| Promociones (22 imágenes) | 3.4 segundos | 1.2 segundos |

## Más a fondo
- **Se cae el servidor, paso a paso**: En la prueba, el equipo quitó el servidor a propósito. Unos 15 segundos después ya arrancaba otro. El nuevo instala lo que necesita, lee sus contraseñas de un lugar seguro, trae la última versión del sitio y toma la misma dirección. A los 247 segundos ya atendía.
- **El cambio tomó un día**: Tres días después del primer despliegue, el equipo pasó del Kubernetes administrado al servidor único. Creó 22 piezas y borró 19. Después buscó lo que pudiera quedar suelto: servidores, discos, direcciones y permisos. No quedó nada de lo anterior cobrando. Como aún no había usuarios, se hizo de una vez.
- **Una versión vieja puede costar seis veces más**: El código pedía una versión de Kubernetes que ya no tenía soporte normal. En ese caso, el precio de lista por hora pasa de 10 a 60 centavos de dólar. Se notó al revisar los precios antes de crear nada, y se usó una versión vigente.
- **Una base, espacios separados**: En lugar de una base por aplicación, había una para todas. Cada aplicación tiene su espacio y su usuario, y solo se aceptan conexiones cifradas. Las personas entran por un túnel que se apaga solo 20 minutos después de la última sesión.
- **El freno que sí estorba**: Si un cambio iba a borrar algo importante, el despliegue se detenía y esperaba a una persona. También detuvo el paso al servidor único, que sí tenía que borrar cosas. Esa vez se aplicó a mano, en dos pasos y con el plan revisado.
- **Qué cambiaría con más visitas**: Primero, un servidor más grande. Después, varios con un balanceador enfrente, que quitaría los minutos de caída. Como el sitio ya corre en Kubernetes, no habría que reescribir la aplicación. No hubo prueba de carga, así que no puedo decir cuántas visitas aguantaba.

## Herramientas
k3s · Amazon EC2 · Amazon RDS · Terraform · GitHub Actions · AWS Secrets Manager

## Ver también
- [[analytics-migration-to-databricks|Migración de analítica a Databricks]]
- [[mlops-orchestrator-on-databricks|Orquestador de MLOps en Databricks]]
- [[ci-cd-for-databricks|CI/CD para Databricks]]
