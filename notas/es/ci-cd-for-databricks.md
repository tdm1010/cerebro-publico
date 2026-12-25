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

## El reto
Cuando la infraestructura de una plataforma de datos se instala a mano, un paso olvidado la puede romper.

## Qué hice
- Diseñé los pipelines junto con el equipo de DevSecOps, que cuida desarrollo, seguridad y operación.
- Pusimos la configuración de la plataforma en código.
- Usamos Jenkins y la línea de comandos de Databricks, así cada cambio se instala solo y con los mismos pasos.

## Arquitectura, paso a paso
1. Alguien necesita cambiar la plataforma
2. El cambio se escribe en código
3. Corren siempre los mismos pasos (Jenkins)
4. El cambio se aplica (Databricks CLI)
5. La plataforma, al día (Databricks)

## Por qué está hecha así
Si nadie instala a mano, a nadie se le olvida un paso.

## Componentes
- **Configuración en código**: Deja ver qué cambió y quién lo cambió.
- **Jenkins**: Corre los pasos, uno tras otro.
- **Databricks CLI**: Aplica cada cambio en la plataforma.
- **Databricks**: La plataforma que recibe el cambio.

## Resultado
Cada cambio sigue el mismo camino, sin pasos a mano.

## Herramientas
CI/CD · Jenkins · Databricks

## Ver también
- [[analytics-migration-to-databricks|Migración de analítica a Databricks]]
- [[mlops-orchestrator-on-databricks|Orquestador de MLOps en Databricks]]
