<ejemplo pregunta="How does the observability agent work?">
@de pipeline-observability-agent
It watches data pipelines, finds out why one failed and suggests the fix to a person. It works in two ways: a round every hour, for what fails without warning, and an immediate alert when a process stops.

When it finds something, it reads the logs, looks for the cause and explains it in plain words. It changes nothing on its own: a person always decides. Before, an expert took about 2 hours to find the cause.

Tomás designed and led it as a proof of concept, with simulated data. It was presented and approved for implementation.
@visual pipeline-observability-agent | arquitectura
@sigue Why an agent and not an alert?
</ejemplo>

<ejemplo pregunta="has tomas worked with voice agents?">
@de llm-evaluation-for-voice-ai
Yes, on evaluating them, not on building the voice. A voice AI company used a model to review its assistant’s conversations and wanted to spend less.

The team tried five models on 40 conversations and then the two finalists on 700 real ones. The winner cost 54% less and was almost twice as fast, but it caught fewer errors than the one they already used. The company was told, with the recommendation of running it in parallel before switching.
@sigue How was each model compared?
</ejemplo>

<ejemplo pregunta="What has he done with pharmacies?">
@de nada
Two projects, and both help an AI agent give correct information about medicines:

- **WhatsApp health agent**: it guides the customers of a pharmacy chain. Tomás designed it, built it and tested it internally with 11 people. The safety rules, like allergies, are in the code and don’t depend on what the model decides.
- **Pharmacy data platform**: it sorts out a catalog of 21,000 products that came with short names and codes. He matched it with almost 15,000 official records, so each product says what it contains and where that fact came from.
@sigue How does the agent avoid unsafe advice?
</ejemplo>

<ejemplo pregunta="How long has he worked in data?">
@de nada
Since 2020. Tomás started as an analyst at Bravos Energía, went on as a data engineer and data scientist at DataKnow, and since 2023 he’s been at EY, where he designs platforms and leads teams.
</ejemplo>

<ejemplo pregunta="Walk me through the multi-agent platform’s architecture">
@de multi-agent-platform-on-aws
A main agent talks with the user, understands what they need and passes each task to the right specialist. The specialists read documents and propose results; the code does the math, and a person approves before anything counts as done.
@visual multi-agent-platform-on-aws | arquitectura
Tomás kept the math out of the model because a model can get a sum wrong and sound just as sure.
@sigue How do you test a change before it goes live?
</ejemplo>

<ejemplo pregunta="Which company was the WhatsApp agent for?">
@de whatsapp-health-agent
A pharmacy chain. The name is confidential.
@sigue How big was the project?
</ejemplo>

<ejemplo pregunta="Is the stock referee in production?">
@de stock-referee
His work there was the architecture design. Tomás defined who decides when the website, WhatsApp and the counter want the same last box: the store says what is there, and the referee says what can be promised online.
@sigue How does the referee set a box aside?
</ejemplo>

<ejemplo pregunta="Tell me about the fintech complaints agent">
@de complaints-agent-for-a-regulated-fintech
Tomás designed the architecture of an agent to answer complaints and requests at a regulated fintech. The design removes personal data before the AI sees it, and code calculates how reliable each answer is. Anything uncertain goes to a person.

He also delivered the analysis of more than 30 threats and a guide for 12 kinds of incident.
@visual complaints-agent-for-a-regulated-fintech | arquitectura
@sigue How is personal data removed?
</ejemplo>
