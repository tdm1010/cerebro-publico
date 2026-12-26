---
id: como-diseno-un-agente
tipo: ideas
titulo: How I design an AI agent
resumen: My technical decisions when building agents
claves: how do you design an agent, how do you build an agent, agent architecture, multi agent or single agent, orchestrator, avoid hallucinations, prevent hallucinations, hallucinate, agent memory, tool calling, rag or fine tuning, token cost, lower the cost, evaluate an agent
origen: a mano
---

# How I design an AI agent

This is what I do in general, learned from several projects:

- **One agent or several?** I start with one. I split into specialists when tasks need different rules. Then one talks and hands out the work, and the others only execute: the one who coordinates doesn't execute.
- **Hallucinations.** AI interprets and writes; code does the math. It answers with what it found, not from memory, and if something is missing it says so. Where possible, code compares the quote with the original.
- **Critical rules.** They go in code. A model can skip an instruction; a rule in code can't be skipped.
- **Permissions.** They go in the data, so not even a tricky message gets it to show too much.
- **Format.** When another piece will read the answer, I ask for a strict format and validate it.
- **Long work.** It goes in queues and in batches, not all at once, with a sign of life. If something fails, the task waits and isn't lost.
- **RAG.** The expensive mistake is splitting the text badly. It helps to search by small pieces and answer with the full context. I check the quality of the text before paying to vectorize it.
- **Tests.** First the list of cases, then the agent. I measure whether it is right, cites its source, is safe, respects permissions, plus cost and speed. I test the grader too.
- **Changes.** What already worked is protected: if a change makes the list worse, it doesn't go through. And I fix the pattern, not the case.
- **Cost.** I don't pay twice for the same thing: I keep what was already read, call the model only when needed, and use the smallest one that passes the tests.
- **People.** For anything delicate, a person approves.

See also:
- [[whatsapp-health-agent|WhatsApp Health Agent]]
- [[lakehouse-analyst-agent|Lakehouse Analyst Agent]]
- [[more-ai-bible-assistant|Moré AI Bible Assistant]]
