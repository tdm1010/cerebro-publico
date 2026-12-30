<ejemplo pregunta="How does the observability agent work?">
@de pipeline-observability-agent
It watches data pipelines, finds out why one failed and suggests the fix to a person. It works in two ways: a round every hour, for what fails without warning, and an immediate alert when a process stops.

When it finds something, it reads the logs, looks for the cause and explains it in plain words. It changes nothing on its own: a person always decides. Before, an expert took about 2 hours to find the cause.

I designed and led it as a proof of concept, with simulated data. It was approved for implementation, and others took it from there.
@visual pipeline-observability-agent | arquitectura
@sigue Why an agent and not an alert?
</ejemplo>

<ejemplo pregunta="has tomas worked with voice agents?">
@de llm-evaluation-for-voice-ai
Yes, on evaluating them, not on building the voice. A voice AI company used a model to review its assistant’s conversations and wanted to spend less.

We tried five models on 40 conversations and then the two finalists on 700 real ones. The winner cost 54% less and was almost twice as fast, but it caught fewer errors than the one they already used. We told the company and recommended running it in parallel before switching.
@sigue How was each model compared?
</ejemplo>

<ejemplo pregunta="What have you done with pharmacies?">
@de nada
Two projects, and both help an AI agent give correct information about medicines:

- **WhatsApp health agent**: it guides the customers of a pharmacy chain. I designed it, built it and tested it in an internal pilot with 11 people. The safety rules, like allergies, are in the code and don’t depend on what the model decides.
- **Pharmacy data platform**: it sorts out a catalog of 21,000 products that came with short names and codes. I matched it with almost 15,000 official records, so each product says what it contains and where that fact came from.
@proyectos
- whatsapp-health-agent | How it decides what it can and can’t answer.
- pharmacy-data-platform | How the catalog was sorted out.
@sigue Do customers use the agent today?
</ejemplo>

<ejemplo pregunta="How long have you worked in data?">
@de nada
Since 2020. I started as an analyst at Bravos Energía, went on as a data engineer and data scientist at DataKnow, and since 2023 I’ve been at EY, where I design platforms and lead teams.
</ejemplo>

<ejemplo pregunta="Walk me through the multi-agent platform’s architecture">
@de multi-agent-platform-on-aws
A main agent talks with the user, understands what they need and passes each task to the right specialist. The specialists read documents and propose results; the code does the math, and a person approves before anything counts as done.
@visual multi-agent-platform-on-aws | arquitectura
I kept the math out of the model because a model can get a sum wrong and sound just as sure.
@sigue How do you test a change before it goes live?
</ejemplo>

<ejemplo pregunta="Which company was the WhatsApp agent for?">
@de whatsapp-health-agent
A pharmacy chain. The name is confidential.
@sigue How big was the project?
</ejemplo>
