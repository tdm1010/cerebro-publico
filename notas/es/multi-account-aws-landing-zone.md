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

## El reto
Cuando cada cuenta de nube se configura a mano, cada una queda distinta. Y un recurso sin etiqueta puede cobrar por meses sin que nadie sepa de quién es.

## Qué hice
- Ayudé a construir una organización de AWS con cuentas separadas, donde cada ajuste es código.
- Quitamos las credenciales del usuario raíz: las cuentas nuevas nacen sin su contraseña ni sus llaves.
- Cada persona entra a una cuenta con un rol temporal, y solo si está en la lista.
- Construí la base de las cuentas de prueba, donde los recursos nuevos de los servicios principales reciben en segundos una etiqueta con quién los creó.
- Protegí las cuentas contra el borrado, porque un cambio que parecía inofensivo pudo reemplazar una completa.

## Arquitectura, paso a paso
1. Cada ajuste, escrito en código (Terraform)
2. Una organización, cuentas separadas (AWS Organizations)
3. Cómo nace cada cuenta: Usuario raíz sin credenciales; Accesos que se vencen; Protegida contra el borrado
4. En las de prueba, cada recurso nuevo recibe su etiqueta (EventBridge + Lambda)
5. Si algo falla, sale un aviso

## Por qué está hecha así
La etiqueta se pone cuando nace el recurso. Buscar a su dueño meses después es más lento y más caro.

## Componentes
- **AWS Organizations**: Agrupa las cuentas y las mantiene separadas entre sí.
- **Terraform**: Escribe cada ajuste como código que se puede revisar.
- **Roles temporales**: Dan acceso solo a las personas de la lista, y se vence.
- **Amazon EventBridge + AWS Lambda**: Detectan cada recurso nuevo y lo etiquetan.
- **Cola y alarmas**: Si falla la etiqueta, el caso se guarda y sale un aviso.

## Resultado
Ningún cambio se aplica sin revisión, y en las cuentas de prueba se sabe quién creó cada recurso. El sistema de etiquetas cuesta menos de un dólar al mes.

## Lo que aprendí
Hay que proteger contra el borrado lo que duele perder.

## Más a fondo
- **Por qué etiquetar al nacer**: cuando se crea un recurso, un evento lo avisa y una función pequeña le pone quién lo creó. Tarda segundos. La alternativa, revisar la cuenta cada mes y preguntar «¿de quién es esto?», llega tarde.
- **Recursos huérfanos**: la base de las cuentas de prueba también busca los que ya nadie usa y siguen cobrando.
- **El susto que dejó una regla**: un cambio que parecía inofensivo habría reemplazado una cuenta completa. Desde entonces, lo que duele perder lleva protección contra el borrado.

## Herramientas
AWS Organizations · Terraform · Amazon EventBridge · AWS Lambda

## Ver también
- [[encrypted-credit-scoring-api|API de scoring con datos cifrados]]
- [[data-governance-for-a-fintech|Gobierno de datos para una fintech]]
