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

## Lo que aprendí
La cuenta de costos se hace antes del primer despliegue, no después de la primera factura.

## Herramientas
k3s · Amazon EC2 · Amazon RDS · Terraform · GitHub Actions · AWS Secrets Manager

## Ver también
- [[analytics-migration-to-databricks|Migración de analítica a Databricks]]
- [[mlops-orchestrator-on-databricks|Orquestador de MLOps en Databricks]]
- [[ci-cd-for-databricks|CI/CD para Databricks]]
