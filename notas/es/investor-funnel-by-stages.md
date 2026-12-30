---
id: investor-funnel-by-stages
tipo: proyecto
titulo: Embudo de inversionistas por etapas
resumen: Casi todo diseño: gasta solo cuando el interés es serio
claves: investor, investors, inversionista, inversionistas, funnel, embudo, franchise, franquicia, franquicias, bureau, buro, bank, statement, estado, de, cuenta, vision, consent, consentimiento, viability, viabilidad, rules, reglas, explainable
origen: pagina
---

# Embudo de inversionistas por etapas

## Qué es
Una cadena de franquicias filtraba a mano a las personas que querían invertir. Revisar a todas es caro, y revisar a pocas deja ir a las buenas. Diseñé un embudo que va de lo gratis a lo caro. La entrada web funcionó en un ambiente de desarrollo. El resto es diseño y no se construyó. Fechas: 2026.

## El reto
Hay que saber pronto quién va en serio, sin gastar en todos y sin pedir datos delicados antes de tiempo.

## Qué hice
- Diseñé la arquitectura y tomé las decisiones. El sitio lo programó sobre todo otra persona del equipo.
- Ordené los pasos por costo: primero reglas, luego IA y al final el buró de crédito.
- Hice que cada calificación traiga sus razones por escrito.
- Dejé en manos de una persona lo dudoso y el cierre.

## Arquitectura, paso a paso
Es un diseño: no se construyó.
1. **La entrada**
   - Solicitud y permiso (Sitio web + Cognito): La persona crea su cuenta, lee el aviso de privacidad y manda sus datos. Sigue: Guarda la solicitud.
   - Guarda la solicitud (Lambda + DynamoDB): Con el registro de lo que se autorizó. Sigue: Primer filtro.
2. **Gratis o casi**
   - Primer filtro (Reglas): Reglas simples, sin costo por cada solicitud. Sigue: Resume la motivación.
   - Resume la motivación (Amazon Bedrock): Para que quien revisa entienda rápido qué busca la persona. Sigue: Lee el estado de cuenta.
3. **Si va en serio**
   - Lee el estado de cuenta (Claude + Bedrock): Dice qué tan seguro está de cada dato. Lo dudoso va con una persona. Sigue: Consulta el buró.
   - Consulta el buró (Con un intermediario): Es el último gasto, y solo con autorización de la persona. Sigue: Alta, media o baja.
4. **La decisión**
   - Alta, media o baja (Motor de reglas): Con las razones por escrito, para poder explicarla. Sigue: Cierra una persona.
   - Cierra una persona (QuickSight + CRM): Ve el caso completo y decide.

## En todo el sistema
- Datos cifrados y acceso acotado (KMS + Lake Formation)

## Por qué está hecha así
Cada paso cuesta más que el anterior, así que cada paso tiene que ganarse el siguiente. Y una calificación sin razones no le sirve a quien decide.

## Qué se decidió y por qué
- **De lo gratis a lo caro**: El buró nunca se consulta con una solicitud recién enviada.
- **Una IA que ve la página, y no solo un lector de texto**: Cada banco entrega sus estados de cuenta con un formato distinto.
- **No medir a un inversionista como deudor**: Aporta capital, no pide un crédito. Por eso se descartó el puntaje de crédito clásico.
- **Un intermediario, y no un contrato directo con el buró**: La empresa no es una institución financiera.

## Qué podía fallar y cómo lo resuelve el diseño
- **Un documento alterado**: Se propuso revisar que los saldos cuadren y compararlos con otras fuentes. Lo dudoso pasa a una persona.
- **Pendiente: ajustar los límites**: Quedó sin calibrar a partir de dónde alguien es alta, media o baja. Cada calificación muestra sus razones y siempre cierra una persona.

## Resultado
La cuenta, la solicitud, el aviso de privacidad y la agenda funcionaron en desarrollo. Leer documentos, consultar el buró y calificar se quedaron en diseño. No hay resultados medidos.

## Lo que aprendí
Haz primero las preguntas baratas. Las caras son para quien llega hasta ahí.

## Herramientas
Amazon Bedrock · AWS Lambda · DynamoDB · Amazon Cognito · AWS KMS · AWS Lake Formation · Amazon QuickSight

## Ver también
- [[encrypted-credit-scoring-api|API de scoring con datos cifrados]]
- [[multi-account-aws-landing-zone|Landing zone multicuenta en AWS]]
- [[data-governance-for-a-fintech|Gobierno de datos para una fintech]]
- [[agents-for-a-cybersecurity-company|Agentes para una empresa de ciberseguridad]]
- [[complaints-agent-for-a-regulated-fintech|Agente de quejas para una fintech regulada]]
