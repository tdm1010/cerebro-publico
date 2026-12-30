---
id: ci-cd-for-databricks
tipo: proyecto
titulo: CI/CD para Databricks
resumen: Los mismos pasos cada vez
origen: pagina
---

# CI/CD para Databricks

## Qué es
Junto con el equipo de DevSecOps, diseñé el proceso que instala solo cada cambio de la plataforma de datos, siempre con los mismos pasos. Lo hice en DataKnow.

## Ficha
- **Mercado**: Crédito
- **Empresa**: Una empresa de información crediticia
- **Tipo de trabajo**: Construido en 2023
- **Mi papel**: Lo diseñé con el equipo de DevSecOps
- **Tamaño**: Tres ambientes, dos pasos con revisión
- **A quién le sirve**: Equipos que todavía instalan cambios a mano

## El reto
Cuando la infraestructura de una plataforma de datos se instala a mano, un paso olvidado la puede romper.

## Qué hice
- Diseñé los pipelines junto con el equipo de DevSecOps, que cuida desarrollo, seguridad y operación.
- Pusimos la configuración de la plataforma en código.
- Usamos Jenkins y la línea de comandos de Databricks, así cada cambio se instala solo y con los mismos pasos.

## Arquitectura, paso a paso
1. **Desarrollo**
   - Se escribe un cambio (Databricks): Cada ambiente vive en su propia cuenta de AWS. Sigue: Se guarda en su rama.
   - Se guarda en su rama (Bitbucket): Cada rama es un ambiente: el historial dice qué hay en cada lugar. Sigue: Otra persona aprueba.
2. **Revisión**
   - Otra persona aprueba (Pull request): Nadie instala nada a mano en pruebas ni en producción. Sigue: Siempre los mismos pasos.
3. **Instalación**
   - Siempre los mismos pasos (Jenkins): Era la herramienta oficial y ya auditada. Copia el código. Sigue: Trae el modelo probado, Pruebas.
   - Trae el modelo probado (MLflow): No se vuelve a entrenar: lo que se probó es lo que se usa. Sigue: Pruebas.
4. **Ambientes**
   - Pruebas (UAT): Aquí se compara con un ejemplo guardado. Sigue: Producción.
   - Producción (PROD): Aquí solo se llega con una segunda aprobación.

## Por qué está hecha así
Jenkins mueve el código y MLflow mueve el modelo. Con los mismos pasos cada vez, instalar deja de depender de la memoria de alguien.

## Qué se decidió y por qué
- **Una rama por ambiente**: El historial dice qué hay en cada lugar.
- **La herramienta que ya estaba aprobada**: Jenkins ya estaba auditado. Una más nueva habría tenido que empezar de cero.
- **Revisión de otra persona**: Antes de pruebas y antes de producción.

## Qué salió mal y cómo se resolvió
- **Databricks no estaba conectado al repositorio**: El primer paso se hacía a mano, siempre igual. De ahí en adelante, todo quedó automático.
- **No veía los modelos**: Al usuario de despliegue le faltaba permiso de lectura. Ahora se le da al registrar un modelo.

## Componentes
- **Configuración en código**: Deja ver qué cambió y quién lo cambió.
- **Jenkins**: Corre los pasos, uno tras otro.
- **Databricks CLI**: Aplica cada cambio en la plataforma.
- **Databricks**: La plataforma que recibe el cambio.

## Resultado
Cada cambio sigue el mismo camino, sin pasos a mano.

## Una rama para cada ambiente
| Ambiente | Quién entra | Qué tiene que pasar |
|---|---|---|
| Desarrollo | Quien desarrolla | Trabajar en una rama aparte |
| Pruebas | Jenkins | Una persona aprueba el cambio |
| Producción | Jenkins | Otra aprobación, los mismos pasos |

## El código y los modelos viajan aparte
| Qué viaja | Quién lo mueve | Por qué |
|---|---|---|
| El código | Jenkins, desde el repositorio | Deja historia |
| El modelo | MLflow, desde el ambiente anterior | Debe ser el mismo que se probó |
| Los permisos | El código, al registrarlo | Solo lectura, y solo lo necesario |

## Más a fondo
- **La rama dice qué hay instalado**: Cada ambiente está atado a una rama. Para saber qué hay en producción no hay que entrar a mirar: se lee la rama, con quién aprobó cada cambio y cuándo.
- **El primer paso**: Subir los notebooks a desarrollo se hacía desde la computadora de cada quien, porque la plataforma aún no estaba conectada al repositorio. De ahí en adelante, todo era automático. Lo que aprendí: hoy empezaría por conectar la plataforma al repositorio.
- **Por qué Jenkins**: Era la herramienta oficial de la empresa y ya había pasado sus auditorías. Traer otra, aunque fuera más nueva, significaba certificarla desde cero.

## Herramientas
CI/CD · Jenkins · Databricks

## Ver también
- [[analytics-migration-to-databricks|Migración de analítica a Databricks]]
- [[mlops-orchestrator-on-databricks|Orquestador de MLOps en Databricks]]
- [[low-cost-cloud-base-for-a-store-site|Base de nube de bajo costo para una tienda]]
