---
id: demo-dra-alba
tipo: demo
titulo: Demo de Dra. Alba
resumen: Escríbele a una farmacia inventada como en WhatsApp
origen: a mano
---

# Demo de Dra. Alba

Es una copia para probar del [[whatsapp-health-agent|Agente de salud en WhatsApp]]. La farmacia se llama Farmacia del Parque y no existe.

## Qué puedes hacer
- Contarle un malestar. Pregunta lo que le falta (edad, alergias) y te orienta con fichas de salud.
- Preguntar qué producto hay. Busca en un catálogo inventado y no nombra nada que no esté ahí.
- Pedir la sucursal más cercana, o una con consultorio, laboratorio o abierta 24 horas.

## Cómo está hecha
1. Antes de llamar a la IA, el código revisa si el mensaje suena a emergencia. Si es así, manda a urgencias sin esperar a la IA.
2. Claude busca en las fichas, en el catálogo y en las sucursales con tres herramientas.
3. El catálogo quita solo lo que choca con las alergias, el embarazo o la edad. No depende de que la IA se acuerde.
4. Antes de enseñar la respuesta, el código revisa que no traiga dosis.

## De dónde sale lo que dice
Las fichas están escritas con mis palabras a partir de fuentes públicas: MedlinePlus, los CDC y el NIDDK. Cada ficha trae su enlace. La demo orienta, no diagnostica y no sustituye a un médico.

## En qué se parece y en qué no
Mismas tres búsquedas, mismas reglas de seguridad en código y mismo trato. No usa el catálogo, las sucursales ni las conversaciones del proyecto original: todo eso aquí es inventado.
