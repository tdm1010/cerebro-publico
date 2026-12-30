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

## Lo que aprendí
Si la plataforma y la lógica médica están separadas, puedes cambiar una sin tocar la otra.

## Herramientas
Amazon Bedrock · AgentCore · LangGraph · Aurora PostgreSQL · DynamoDB · Terraform

## Ver también
- [[more-ai-bible-assistant|Asistente bíblico Moré AI]]
- [[whatsapp-health-agent|Agente de salud en WhatsApp]]
- [[rag-for-complex-documents|RAG para documentos complejos]]
- [[ai-search-review-for-education|Revisión de búsqueda con IA para educación]]
- [[air-waybills-to-customs|De guías aéreas a la aduana]]
- [[tender-reader|Lector de licitaciones]]
