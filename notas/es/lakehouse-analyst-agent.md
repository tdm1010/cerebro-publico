---
id: lakehouse-analyst-agent
tipo: proyecto
titulo: Agente Lakehouse Analyst
resumen: Pregúntale lo que sea a los datos de tu empresa
origen: pagina
---

# Agente Lakehouse Analyst

## Qué es
Le preguntas a los datos de tu empresa en Teams o WhatsApp. El agente confirma quién eres, escribe el SQL y explica el resultado, solo con lo que tu puesto te deja ver. Ya funciona con datos de ejemplo. Fechas: 2026.

## Ficha
- **Mercado**: Datos y análisis para empresas
- **Empresa**: Producto propio del equipo, con tres empresas de ejemplo
- **Hasta dónde llegó**: Piloto que funciona, con datos de ejemplo
- **Mi papel**: Lo diseñé y lo programé todo
- **Tamaño**: 18 tablas y unos 455,000 registros de ejemplo
- **A quién le sirve**: Equipos que esperan días una respuesta que ya está en sus datos

## El reto
Los equipos de negocio esperan días por un reporte para contestar una sola pregunta. Y cuando se conecta un chat a los datos de la empresa, aparece otro problema: quién puede ver qué.

## Qué hice
- Lo diseñé y lo programé todo: el agente, los canales, los permisos y la infraestructura.
- Separé el agente de los canales. Cada canal tiene un adaptador que traduce sus mensajes, así WhatsApp entró sin tocar al agente.
- Puse los permisos en los datos, por empresa, por tabla y por columna. Si una pregunta necesita algo que no puedes ver, el agente lo dice antes de escribir la consulta.
- Resolví cómo saber quién pregunta: en Teams, con la cuenta del trabajo; en WhatsApp, solo con números registrados.
- Le di a cada canal su formato. En Teams ordenas una tabla y cambias de página sin volver a llamar a la IA.
- Hice que recuerde la conversación y que trabaje en segundo plano, para que una consulta larga no se corte.

## Arquitectura, paso a paso
1. **Canales**
   - Pregunta en Teams (Azure Bot Service): Cada canal tiene su propio adaptador. Si uno falla, el otro sigue. Sigue: Tu cuenta de la empresa.
   - O en WhatsApp (SNS + SQS): Solo entran números dados de alta. Si algo falla, el mensaje espera en una fila. Sigue: Tu cuenta de la empresa.
2. **Quién eres**
   - Tu cuenta de la empresa (Entra ID + Cognito): Entras una vez con tu cuenta del trabajo. AWS decide tu empresa y tu puesto, no el agente. Sigue: Credenciales que se vencen.
   - Credenciales que se vencen (AWS STS): El agente no puede leer datos con su propia identidad. Usa la tuya, por un rato. Sigue: Entiende y escribe el SQL.
3. **Agente**
   - Entiende y escribe el SQL (Strands + AgentCore): Tiene cuatro herramientas: listar empresas, listar tablas, describir una tabla y consultar. Sabe cómo se unen las tablas. Sigue: Recuerda y pagina, Qué tablas y columnas.
   - Recuerda y pagina (DynamoDB): Guarda los últimos siete turnos. Ordenar o ver más filas no vuelve a llamar al modelo.
4. **Permisos**
   - Qué tablas y columnas (Lake Formation): Los permisos van por etiquetas. Tres reglas hacen el trabajo de más de 18. Sigue: Corre la consulta.
5. **Datos**
   - Corre la consulta (Amazon Athena): No hay un servidor que mantener prendido: se paga por consulta. Sigue: Las tablas de la empresa.
   - Las tablas de la empresa (Iceberg + S3): 18 tablas con datos de ejemplo de tres giros.

## En todo el sistema
- AWS y Azure como código (Terraform)
- 30 preguntas comparadas con el SQL correcto
- Secretos cifrados (SSM)

## Por qué está hecha así
Los permisos están en los datos y no en el prompt. Si la IA se equivoca o alguien intenta engañarla, AWS igual dice que no.

## Qué se decidió y por qué
- **Un adaptador por canal**: El agente nunca sabe si le hablan por Teams o por WhatsApp. Sumar un canal no lo toca.
- **Permisos por etiquetas**: Tres reglas reemplazan más de 18, y una tabla nueva solo necesita su etiqueta.
- **Una base por empresa**: Es más fácil de entender y de auditar que una tabla compartida con un filtro.
- **Botones que no llaman a la IA**: Ordenar o cambiar de página usa lo ya consultado. Cuesta casi nada.

## Qué salió mal y cómo se resolvió
- **Los permisos no se estaban aplicando**: El servicio trae un permiso heredado que deja pasar a todos. Se quitó de cada base y cada tabla, y después se probó caso por caso.
- **La IA inventaba llamadas a sus herramientas**: Estaban declaradas de una forma que el framework no reconocía. Se corrigió la declaración.
- **Consultas lentas**: Se le dieron las formas válidas de unir las tablas, para que no las adivine.

## Componentes
- **Adaptadores de canal**: Uno para Teams y otro para WhatsApp. Reciben, traducen y contestan.
- **Amazon Bedrock AgentCore**: Corre al agente, que convierte la pregunta en SQL y explica el resultado.
- **Microsoft Entra ID + Amazon Cognito**: Confirman quién pregunta y qué puesto tiene.
- **AWS Lake Formation**: Decide qué tablas y columnas puede ver cada puesto.
- **Amazon S3 + Apache Iceberg + Athena**: S3 guarda los datos en tablas Iceberg y Athena corre la consulta, sin un servidor que cuidar.
- **Amazon DynamoDB**: Recuerda la conversación y la última tabla.
- **Terraform**: Vuelve a instalar todo en la cuenta de otra empresa, en AWS y Azure.

## Resultado
Ha contestado en Teams y en WhatsApp, con datos de ejemplo de tres tipos de empresa: comercio, farmacia y clínica. Está hecho para instalarse en la cuenta de cada empresa.

## Números
- **29 / 30** preguntas correctas, en la prueba de mayo de 2026
- **22.6 s** tiempo promedio por respuesta
- **455,000** registros de ejemplo, aproximadamente

## Lo que aprendí
Los permisos van en los datos, no en las instrucciones que le das a la IA.

## Qué alcanza a ver cada puesto
| Puesto | Ve | No ve |
|---|---|---|
| Administrador | Todo lo de su empresa, con costos | Otras empresas |
| Analista | La operación y datos de contacto | Costos y sueldos |
| Lector | Solo información general | Datos personales y costos |

## Tres empresas de ejemplo para preguntar
| Empresa | Datos de ejemplo | Una pregunta que contesta |
|---|---|---|
| Comercio | 50,000 pedidos y 5,000 clientes | ¿Cuántos clientes nuevos hubo cada mes? |
| Farmacia | 80,000 recetas y 80 sucursales | ¿Qué medicamentos se surten más? |
| Clínica | 40,000 citas y 8,000 pacientes | ¿Qué porcentaje de pacientes falta a su cita? |

## Más a fondo
- **Respuestas largas**: la puerta de entrada de la nube corta a los 29 segundos y una consulta puede tardar más. Por eso el canal avisa que ya está trabajando, el agente sigue en segundo plano y la respuesta llega cuando está lista.
- **Un solo agente, muchos canales**: el agente nunca sabe si le hablan por Teams o por WhatsApp. WhatsApp entró después y al agente no se le cambió nada.
- **Credenciales dañadas**: una credencial puede estar vigente y dañada a la vez. El sistema distingue los dos casos y se recupera solo.
- **Cómo mejoró**: con una lista fija de preguntas. En la primera ronda contestó bien poco más de la mitad, sobre todo porque perdía el acceso a los datos y las siguientes fallaban en cadena. Con eso arreglado, la siguiente llegó a 29 de 30.
- **Cómo está armado el agente**: con Strands Agents, sobre Bedrock AgentCore, con Claude como modelo.
- **Qué haría distinto**: registrar el uso y el costo desde el primer día.
- **Una pregunta en Teams, paso a paso**: Alguien pregunta qué medicamentos se surten más. En menos de tres segundos, una tarjeta avisa que ya está trabajando. El agente revisa qué tablas puede ver esa persona, escribe la consulta y la corre. Después, la misma tarjeta cambia por la respuesta, con hasta diez filas por página.
- **Cómo se califican las 30 preguntas**: Son diez preguntas por cada empresa de ejemplo, y cada una tiene una consulta con el resultado correcto. El agente contesta y se comparan los dos resultados. En la prueba de mayo acertó 29 de 30. La que falló pedía la marca principal: dio una, y el resultado esperado traía 97.
- **Por qué salió baja la primera ronda**: La primera ronda completa en la nube dio 16 de 30. Después de una consulta lenta se perdía el acceso, y las preguntas siguientes fallaban en cadena. La prueba se cambió para volver a entrar antes de cada pregunta y esperar más, y la siguiente ronda dio 29.
- **Cuánto tarda una respuesta**: En esa prueba, una respuesta tardó 22.6 segundos en promedio y la más lenta, 45. Es mucho para un chat y poco comparado con esperar días por un reporte. Por eso el primer aviso llega enseguida, y ordenar una tabla usa los resultados que ya se guardaron.
- **La pregunta no se pierde al entrar**: Si alguien pregunta antes de entrar con su cuenta, el agente guarda la pregunta diez minutos y manda la tarjeta para entrar. Cuando la persona regresa, contesta lo que había preguntado, sin hacerla escribir otra vez. Es un detalle pequeño, pero es lo primero que ve un usuario nuevo.
- **La misma tabla en una pantalla chica**: Una tabla con muchas columnas no se lee en un teléfono. En WhatsApp cada registro es un bloque corto de texto, y al escribir «más» llega el resto. En Teams, una tabla angosta se queda como tabla y una ancha pasa a una tarjeta por fila. La respuesta del agente no cambia.
- **Qué falta antes de usarlo de verdad**: Todo se probó con datos inventados, aunque los nombres y precios salen de catálogos públicos para que parezcan reales. Con los datos de una empresa, primero harían falta la descripción de sus tablas y otra lista de preguntas con respuestas correctas. Solo entonces se sabría qué tan bien funciona ahí.

## Herramientas
Amazon Bedrock · Bedrock AgentCore · Amazon Athena · Apache Iceberg · AWS Lake Formation · Azure · Terraform

## Ver también
- [[multi-agent-platform-on-aws|Plataforma multiagente en AWS]]
- [[pipeline-observability-agent|Agente de observabilidad de pipelines]]
- [[app-testing-agent|Agente que prueba una app]]
- [[daily-cloud-cost-agent|Agente de costos diarios de la nube]]
- [[agent-for-soil-diagnosis|Agente para diagnóstico de suelos]]
- [[lost-order-alerts|Avisos de pedidos perdidos]]
- [[proposal-factory-with-ai-agents|Fábrica de propuestas con agentes]]
- [[homeowners-assembly-assistant|Asistente para asambleas de vecinos]]
- [[demo-lakehouse-analyst|Demo del Lakehouse Analyst]]
