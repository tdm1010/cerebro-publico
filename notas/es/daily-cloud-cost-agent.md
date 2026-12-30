---
id: daily-cloud-cost-agent
tipo: proyecto
titulo: Agente de costos diarios de la nube
resumen: El gasto llega por correo cada día
claves: daily, cost, agent, costos, diarios, gasto, spending, email, correo, report, reporte, openclaw, bot, aws, bill, factura
origen: pagina
---

# Agente de costos diarios de la nube

## Qué es
La factura de la nube llega tarde y no dice quién gastó. Construí un agente que cada día manda el gasto por cuenta, por proyecto y por modelo de IA, y contesta preguntas en el chat. Lo uso a diario. Fechas: 2026.

## Ficha
- **Mercado**: Gasto en la nube
- **Empresa**: Un equipo con varias cuentas de AWS
- **Tipo de trabajo**: En uso diario
- **Mi papel**: Lo construí y lo opero
- **Tamaño**: Un reporte al día, en unos 15 segundos
- **A quién le sirve**: Equipos chicos que quieren notar un cargo antes de que llegue la factura

## El reto
Un cargo de red aparecía cada día y nadie sabía quién lo había creado. Hacía falta un aviso diario, sin abrir la consola.

## Qué hice
- Hice el reporte, los permisos y la operación, sobre una plataforma de agentes de código abierto.
- Dejé las cuentas en código: el modelo solo puede correr el script.
- Hice que compare cada día con el anterior y con la semana, y que estime el cierre del mes.
- Le di acceso de solo lectura.

## Arquitectura, paso a paso
1. **Cada día**
   - Arranca solo (6 p. m.): Recuerda el último día que mandó, para no repetirlo. Sigue: Solo corre una tarea.
2. **Agente**
   - Solo corre una tarea (OpenClaw + Docker): El modelo solo puede correr el script. No tiene permiso de calcular ni de escribir cifras. Sigue: El código hace las cuentas.
3. **Los números**
   - El código hace las cuentas (Node.js): Compara el día con el anterior y con la semana, y estima el cierre del mes. Sigue: El gasto oficial, Correo, Chat.
   - El gasto oficial (Cost Explorer): Por cuenta, servicio, proyecto y modelo de IA. Con acceso de solo lectura.
4. **El aviso**
   - Correo (Amazon SES): El reporte completo, cuenta por cuenta.
   - Chat (Google Chat): El resumen, y ahí mismo se le puede preguntar.

## En todo el sistema
- Puede leer, nunca cambiar (IAM)
- Avisa si falla

## Por qué está hecha así
Un correo diario cuesta menos que un tablero. En el laboratorio, el tablero llegó a costar más que la cuenta que vigilaba.

## Qué se decidió y por qué
- **Reportar el día de hace dos**: AWS tarda de 24 a 48 horas en asentar el gasto. El de ayer saldría incompleto.
- **Un correo y no un tablero**: El tablero costaba más que la cuenta que vigilaba.
- **Avisar solo si de verdad importa**: Tiene que subir mucho contra el promedio y además pasar de un dólar. Si no, todo es ruido.

## Qué salió mal y cómo se resolvió
- **Retiraron el modelo de IA**: Y ese día no hubo reporte. Quedó escrito cómo cambiarlo y probarlo en minutos.
- **Las cuentas nuevas no aparecían**: Sin gasto, no salían en la factura. Ahora la lista viene de la organización.

## Resultado
Funciona todos los días. El primer cargo que sacó a la luz llevó a limpiar recursos que ya nadie usaba.

## Números
- **~15 s** por corrida
- **1.5×** el promedio de la semana, para llamarlo pico
- **7** días de comparación

## Lo que aprendí
Si una tarea siempre es igual, basta un script. La IA aporta cuando alguien pregunta.

## Qué dispara cada aviso
| Aviso | Cuándo sale | Qué agrega |
|---|---|---|
| Pico | 1.5 veces el promedio semanal, más un dólar | El servicio que más subió |
| Servicio nuevo | Hoy cobra y en la semana no | Su nombre y su monto |
| Anomalía de AWS | El detector de AWS ve algo raro | Fechas y causa probable |
| Fuera de reposo | Una cuenta tranquila gasta o tiene aviso | Vuelve su tarjeta completa |

## Qué contesta cada sección
| Sección | Pregunta que contesta |
|---|---|
| Resumen | ¿Cuánto se gastó y cómo cerrará el mes? |
| Por cliente | ¿Para quién es este gasto? |
| Por cuenta | ¿Qué cuenta cambió en los últimos siete días? |
| Por proyecto | ¿De qué proyecto es cada cargo? |
| Modelos de IA | ¿Qué modelo cobró y quién lo llamó? |

## Más a fondo
- **El cargo que nadie reconocía**: El reporte mostraba cada día un cargo pequeño de red, pero el nombre del servicio no lo explicaba. Separarlo por tipo de uso dio la respuesta: una conexión privada siempre prendida y direcciones que nadie usaba. Se quitaron, junto con copias viejas que seguían cobrando.
- **Por qué dos condiciones para un pico**: Una cuenta que pasa de dos centavos a diez creció cinco veces, y no importa. Una que gasta mucho puede subir un dólar cualquier día normal. Pedir las dos cosas, una vez y media el promedio y al menos un dólar más, quita los dos tipos de ruido.
- **Cuentas en reposo**: Las cuentas con poca actividad ocupan un renglón en lugar de una tarjeta completa, y así el correo se queda corto. Se despiertan solas si tienen un aviso o gastan un dólar en un día. Decidir cuáles descansan le toca a una persona, no al agente.
- **Cómo se estima el cierre del mes**: Parte del pronóstico de la propia AWS. Lo que falta por gastar se reparte entre las cuentas según su promedio de los últimos siete días. Si AWS no da pronóstico, usa ese promedio por los días que quedan. Los impuestos van aparte, porque llegan de golpe.
- **Que el total cuadre**: Cuando se cierra una cuenta, deja de tener tarjeta, pero lo que gastó ese mes sigue en el total. Sin una explicación, la suma de las tarjetas no coincidiría. Una nota nombra las cuentas cerradas y su monto del mes, y así los números cuadran.
- **Qué le agregaría**: Separar el gasto por región y por persona, y que busque por sí solo recursos olvidados. También un aviso si la computadora donde corre se apaga, para que un día sin reporte no pase desapercibido.

## Herramientas
OpenClaw · Docker · Node.js · AWS Cost Explorer · Amazon SES

## Ver también
- [[multi-agent-platform-on-aws|Plataforma multiagente en AWS]]
- [[lakehouse-analyst-agent|Agente Lakehouse Analyst]]
- [[pipeline-observability-agent|Agente de observabilidad de pipelines]]
- [[app-testing-agent|Agente que prueba una app]]
- [[agent-for-soil-diagnosis|Agente para diagnóstico de suelos]]
- [[lost-order-alerts|Avisos de pedidos perdidos]]
- [[proposal-factory-with-ai-agents|Fábrica de propuestas con agentes]]
- [[homeowners-assembly-assistant|Asistente para asambleas de vecinos]]
