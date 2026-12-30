---
id: children-s-health-assistant
tipo: proyecto
titulo: Asistente de salud infantil
resumen: Orienta a los papás, no diagnostica
claves: pediatric, pediatria, pediatrico, children, ninos, infantil, fever, fiebre, parents, padres, papas, health, salud, langgraph, pgvector, migration
origen: pagina
---

# Asistente de salud infantil

## Qué es
Una empresa de salud digital quería orientar a los papás que preguntan por fiebre a cualquier hora. Lideré dos fases: el asistente que contesta con el contenido médico de la empresa y su paso a una plataforma administrada. Fechas: 2025 – 2026.

## Ficha
- **Mercado**: Salud digital
- **Empresa**: Una empresa de salud digital que orienta a papás
- **Hasta dónde llegó**: Dos fases, entregadas y aceptadas
- **Mi papel**: Lideré las dos fases; el código lo escribió el equipo
- **Tamaño**: 1 tema, la fiebre; 3 rutas posibles por mensaje y 12 datos por reunir
- **A quién le sirve**: Cualquier servicio que debe detectar lo urgente antes de contestar

## El reto
Los papás preguntan de madrugada, y un chat general puede contestar cualquier cosa. La orientación tenía que salir de contenido revisado.

## Qué hice
- Lideré las dos fases. El código lo escribió el equipo.
- Probamos dos caminos antes de elegir: modelos de código abierto y servicios administrados.
- Conectamos el asistente al chat que la empresa ya usaba.
- En la segunda fase provocamos fallas a propósito para comprobar que sonaran las alarmas.

## Arquitectura, paso a paso
1. **Donde preguntan los papás**
   - El chat que ya usan (La plataforma de la empresa): No hay una app nueva: el asistente se conecta a la que ya existe. Sigue: Solo sistemas autorizados.
2. **Entrada**
   - Solo sistemas autorizados (Con una clave): Nadie más puede usar el asistente. Sigue: Entiende y orienta.
3. **Agente**
   - Entiende y orienta (LangGraph + AgentCore): En la segunda fase se movió a una plataforma administrada sin tocar la lógica clínica. Sigue: Escribe la respuesta, Su contenido médico, La plática hasta ahora.
   - Escribe la respuesta (Claude + Bedrock): Con lo que encontró el agente, no de memoria.
4. **Lo que consulta**
   - Su contenido médico (PostgreSQL + pgvector): Los documentos de la empresa, buscados por significado.
   - La plática hasta ahora (DynamoDB): Para que los papás no tengan que repetir.

## En todo el sistema
- Métricas y alarmas propias (CloudWatch)
- Provocamos fallas para ver si avisaba
- Todo como código (Terraform)

## Por qué está hecha así
La plataforma y la lógica médica están separadas. Por eso se pudo cambiar una sin volver a validar la otra.

## Qué se decidió y por qué
- **Probar antes de elegir**: Modelos de código abierto y servicios administrados, con el mismo caso.
- **Mover la plataforma sin tocar lo médico**: Así no hace falta validar todo otra vez.
- **Métricas propias**: Las del servicio dicen si está prendido. Las propias dicen si está contestando.

## Resultado
Las dos fases se entregaron y se aceptaron, con manuales y capacitación para el equipo de la empresa.

## Números
- **3** rutas después de cada mensaje
- **12** datos que busca reunir
- **8** medidas propias

## Lo que aprendí
Si la plataforma y la lógica médica están separadas, puedes cambiar una sin tocar la otra.

## Tres rutas después de cada mensaje
| Ruta | Cuándo | Qué recibe el papá |
|---|---|---|
| Preguntar | Falta algo importante o no cuadra | Una pregunta a la vez |
| Orientar | Los datos clave están completos | Orientación por partes y cuándo buscar atención |
| Urgente | Hay una señal de alarma grave | Ir a urgencias ya, y qué llevar |

## Qué puede ver el equipo
| Qué se cuenta | Qué dice |
|---|---|
| Conversaciones y mensajes | Cuánto se usa |
| Mensajes con error técnico | Si algún papá se quedó sin respuesta |
| Conversaciones que llegan a cada paso | Dónde se va la gente |
| Conversaciones marcadas como urgentes | Si de pronto suben los casos serios |
| Orientación dada sin fiebre real | Si recomienda de más |

## Más a fondo
- **Qué pasa con una señal de alarma**: Después de cada mensaje, unas reglas fijas en el código buscan señales de alarma. Si encuentran una grave, el asistente se salta las preguntas que faltan y dice que hay que ir a urgencias. En esa ruta no da dosis ni sugiere esperar a ver cómo sigue.
- **Con sueño, los números salen mal**: A las tres de la mañana cualquiera escribe una temperatura imposible. El asistente revisa que la edad y la temperatura tengan sentido. Si alguien dice que no tiene termómetro y luego da un número exacto, le pregunta cómo lo midió antes de decidir algo.
- **Si no hay termómetro**: No se atora. Pregunta si pueden conseguir uno y, si no, explica cómo estimar con el tacto. Toma ese dato como aproximado, contesta con más cuidado e insiste en conseguir el termómetro. Un formulario se habría detenido en el campo vacío.
- **Doce datos, tres pesos**: No todo pesa igual. La edad, la temperatura y el tiempo con fiebre son indispensables. Siguen seis importantes, como la respiración y la hidratación, y tres que completan el cuadro. Sin los indispensables no hay orientación, aunque esté todo lo demás.
- **Otro agente hace de papá preocupado**: Para probarlo, un segundo agente hace de papá con un caso inventado. Escribe con errores, se impacienta y no cuenta todo de golpe. Al final compara la ruta esperada con la que obtuvo. Eso prueba la plática; no sustituye una revisión médica.
- **Cómo llega la cuenta a la alarma**: Una función pequeña lee la base de conversaciones dentro de la red privada, hace las cuentas y publica cada número en el servicio de monitoreo. La parte que calcula no sabe dónde se publica. Agregar una medida es escribir una consulta, no rehacer el monitoreo.

## Herramientas
Amazon Bedrock · AgentCore · LangGraph · Aurora PostgreSQL · DynamoDB · Terraform

## Ver también
- [[more-ai-bible-assistant|Asistente bíblico Moré AI]]
- [[whatsapp-health-agent|Agente de salud en WhatsApp]]
- [[rag-for-complex-documents|RAG para documentos complejos]]
- [[ai-search-review-for-education|Revisión de búsqueda con IA para educación]]
- [[air-waybills-to-customs|De guías aéreas a la aduana]]
- [[tender-reader|Lector de licitaciones]]
