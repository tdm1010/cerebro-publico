---
id: multi-account-aws-landing-zone
tipo: proyecto
titulo: Landing zone multicuenta en AWS
resumen: Cuentas separadas, cada ajuste en código
origen: pagina
---

# Landing zone multicuenta en AWS

## Qué es
Ayudé a construir una organización de AWS con cuentas separadas, donde cada ajuste es código y los accesos se vencen. En las de prueba, los recursos nuevos reciben una etiqueta con quién los creó. Fechas: 2026.

## Ficha
- **Mercado**: Infraestructura en la nube
- **Empresa**: La organización de AWS del propio equipo
- **Tipo de trabajo**: En uso
- **Mi papel**: Ayudé a construir la organización; construí la base de las cuentas de prueba
- **Tamaño**: Una base de 23 recursos por cuenta, etiquetas en 8 servicios de AWS
- **A quién le sirve**: Cualquier equipo al que ya no le basta una sola cuenta de nube

## El reto
Cuando cada cuenta de nube se configura a mano, cada una queda distinta. Y un recurso sin etiqueta puede cobrar por meses sin que nadie sepa de quién es.

## Qué hice
- Ayudé a construir una organización de AWS con cuentas separadas, donde cada ajuste es código.
- Quitamos las credenciales del usuario raíz: las cuentas nuevas nacen sin su contraseña ni sus llaves.
- Cada persona entra a una cuenta con un rol temporal, y solo si está en la lista.
- Construí la base de las cuentas de prueba, donde los recursos nuevos de los servicios principales reciben en segundos una etiqueta con quién los creó.
- Protegí las cuentas contra el borrado, porque un cambio que parecía inofensivo pudo reemplazar una completa.

## Arquitectura, paso a paso
1. **Quién entra**
   - Personas (Rol por tiempo limitado): Cada persona entra con su nombre. El acceso se vence solo. Sigue: Una cuenta central.
   - Despliegue automático (GitHub Actions + OIDC): Sin llaves guardadas. Cada rol acepta un solo repositorio y una sola rama. Sigue: Una cuenta central.
2. **Gestión**
   - Una cuenta central (AWS Organizations): Abre, agrupa y cierra a las demás, y recibe una sola factura. Sigue: Desarrollo, Producción, Pruebas.
3. **Cuentas separadas**
   - Desarrollo: Un error aquí no llega a lo que usa la gente. Sigue: Su propia red.
   - Producción: Lo que usa la gente. Borrar algo importante pide a una persona. Sigue: Su propia red, Acceso sin puertas abiertas.
   - Pruebas: Para experimentar, con aviso de costo. Sigue: Etiqueta de quién lo creó.
4. **Base de cada cuenta**
   - Su propia red (VPC): Con rangos que no chocan y la base de datos sin entrada desde internet.
   - Acceso sin puertas abiertas (Session Manager): Para llegar a la base se abre un túnel temporal. No hay puertos ni llaves SSH.
   - Etiqueta de quién lo creó (EventBridge + Lambda): Los recursos nuevos de ocho servicios de AWS quedan etiquetados en menos de un minuto. Así se sabe de quién es cada gasto.

## En todo el sistema
- Cada cuenta, como código (Terraform)
- Protección contra el borrado
- Los repositorios se pasan datos sin pasarse secretos (Parameter Store)

## Por qué está hecha así
Con cuentas separadas, un error o un gasto no se contagia. Y como todo es código, abrir y cerrar una se puede repetir: Tomás ya hizo el ciclo completo.

## Qué se decidió y por qué
- **Llaves temporales para instalar**: GitHub pide acceso para cada cambio. No hay una llave guardada que se puedan robar.
- **Un túnel en lugar de una puerta abierta**: Empezamos con una base limitada por dirección y la cambiamos: mismo costo, sin exponerla.
- **Etiquetar después de crear, no bloquear**: No frena a nadie, y se sabe quién creó cada cosa.

## Qué salió mal y cómo se resolvió
- **Un cambio que habría reemplazado una cuenta**: Cambiar su correo en el código significaba crearla de nuevo. La protección contra el borrado lo frenó.
- **Cuentas nuevas con servicios apagados**: Algunos tardan días en activarse. Quedó una guía con qué revisar.
- **La función de etiquetas se disparaba sola**: Etiquetaba, eso generaba un evento y volvía a empezar. Lo resolvió un filtro por identidad.

## Componentes
- **AWS Organizations**: Agrupa las cuentas y las mantiene separadas entre sí.
- **Terraform**: Escribe cada ajuste como código que se puede revisar.
- **Roles temporales**: Dan acceso solo a las personas de la lista, y se vence.
- **Amazon EventBridge + AWS Lambda**: Detectan un recurso nuevo y lo etiquetan, en ocho servicios de AWS.
- **Cola y alarmas**: Si falla la etiqueta, el caso se guarda y sale un aviso.

## Resultado
Ningún cambio se aplica sin revisión, y en las cuentas de prueba se sabe quién creó cada recurso. El sistema de etiquetas cuesta menos de un dólar al mes.

## Números
- **23** recursos en la base de una cuenta
- **8** servicios de AWS con etiqueta automática
- **< 1 min** para etiquetar un recurso nuevo, en la prueba registrada

## Lo que aprendí
Hay que proteger contra el borrado lo que duele perder.

## Tres formas de etiquetar recursos
| Opción | Qué tan rápido | Qué se decidió |
|---|---|---|
| Un evento y una función | Segundos | Elegida para las cuentas de prueba |
| Una regla que revisa los recursos (AWS Config) | De minutos a horas | Descartada: más lenta y más cara |
| Las dos juntas | Segundos, más una revisión después | La opción para cuentas de producción |

## Cerrar una cuenta, en orden
| Paso | Qué se quita | Por qué en ese momento |
|---|---|---|
| 1. El sitio web | 45 recursos | Lee ajustes que publica la parte de datos |
| 2. Los datos | 16 recursos, después de una copia final | Depende de la red de la cuenta |
| 3. La base | 33 recursos | Para entonces ya nadie la usa |
| 4. La cuenta | La cuenta misma | AWS permite reabrirla durante 90 días |

## Más a fondo
- **Por qué etiquetar al nacer**: cuando se crea un recurso, un evento lo avisa y una función pequeña le pone quién lo creó. Tarda segundos. La alternativa, revisar la cuenta cada mes y preguntar «¿de quién es esto?», llega tarde.
- **El susto que dejó una regla**: un cambio que parecía inofensivo habría reemplazado una cuenta completa. Desde entonces, lo que duele perder lleva protección contra el borrado.
- **Abrir una cuenta lleva dos vueltas**: La primera vuelta solo crea la cuenta. La segunda entra en ella y arma la red, el lugar donde Terraform guarda su registro y la conexión con GitHub. No puede ser un solo paso, porque Terraform necesita que la cuenta exista antes de poder entrar.
- **Empezó a mano y después se volvió código**: La organización se creó primero con comandos. Un mes después pasó a Terraform sin rehacerla: el código se escribió para que coincidiera con lo que ya existía. Desde entonces, un plan sin cambios es la prueba de que el código y la realidad dicen lo mismo.
- **Qué pasa cuando alguien crea un recurso**: AWS registra la creación y un evento arranca una función pequeña. Revisa que el recurso no tenga etiqueta, busca quién lo creó y la escribe. Si falla, lo intenta tres veces más y después guarda el caso 14 días para que lo revise una persona.
- **Hasta dónde llegan las etiquetas**: Escucha 20 tipos de eventos en 8 servicios, entre ellos servidores, almacenamiento, bases de datos y funciones. Contenedores, Glue y filas de mensajes serían los siguientes. En la prueba registrada, un bucket creado sin etiqueta ya la tenía en menos de un minuto.
- **Un detalle que podía borrar etiquetas**: En S3, escribir una etiqueta reemplaza todas las demás. Si la función escribiera solo la suya, borraría lo que el equipo ya había puesto. Por eso primero lee las que existen, agrega la nueva y guarda la lista completa.
- **De dónde sale el cobro**: Tener varias cuentas no cuesta: AWS no cobra por la organización, las cuentas ni los roles. Cobra por lo que corre adentro. Por eso la base no lleva una salida compartida a internet (NAT) siempre prendida, y un script muestra el costo estimado antes de aplicar algo.

## Herramientas
AWS Organizations · Terraform · Amazon EventBridge · AWS Lambda

## Ver también
- [[encrypted-credit-scoring-api|API de scoring con datos cifrados]]
- [[data-governance-for-a-fintech|Gobierno de datos para una fintech]]
- [[agents-for-a-cybersecurity-company|Agentes para una empresa de ciberseguridad]]
- [[complaints-agent-for-a-regulated-fintech|Agente de quejas para una fintech regulada]]
- [[investor-funnel-by-stages|Embudo de inversionistas por etapas]]
