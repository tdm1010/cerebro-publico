<ejemplo pregunta="How does the observability agent work?">
@de pipeline-observability-agent
@titular The most expensive failures are the ones that show up green.
@parte
A data process can finish without a single error and still leave the numbers wrong. Days go by before anyone notices, and then an expert spent about 2 hours finding the cause.
@visual pipeline-observability-agent | corridas
@parte An agent that gets suspicious even when all looks fine
- Two ways in | A round every hour for quiet failures, and an instant call when something stops.
- It reads, it doesn’t touch | It explains the cause and suggests the fix. A person decides.
@cambio Finding the cause | about 2 hours | minutes
@parte
I designed it and led it as a proof of concept, with simulated data. It was approved for implementation, and that’s where my part ended.
@sigue Why an agent and not an alert? | How is it built?
</ejemplo>

<ejemplo pregunta="What have you done with AI agents?">
@de nada
@titular I let AI do the talking, but not decide what can’t go wrong.
@parte
In a health agent, the safety rules lived in the instructions and the model skipped them twice. I moved them into code. I’ve split the work the same way since: AI interprets, code calculates and protects, and a person approves anything delicate.
@proyectos
- whatsapp-health-agent | It guides people on WhatsApp and takes allergies into account.
- multi-agent-platform-on-aws | A team of specialists run by one main agent, already in production.
- lakehouse-analyst-agent | Ask your data anything and see only what your role allows.
@sigue How do you test that an agent is reliable? | When is AI the wrong choice?
</ejemplo>

<ejemplo pregunta="Is it worth switching models to spend less?">
@de llm-evaluation-for-voice-ai
@titular Yes, if you also measure what you lose.
@parte
A voice AI company wanted to cut its spending. We tried five models and put the two finalists through 700 real conversations.
@tabla What it gained and what it gave up | What | Result
- Cost | 54% less
- Wait | 7.8 seconds instead of 13.9
- Errors caught | Fewer than before
@parte We also deliver the uncomfortable part
The winner caught fewer errors, and we reported it that way. Choosing well isn’t picking the cheapest: it’s knowing what you’re giving up.
@sigue How did you run the test? | What other costs have you cut?
</ejemplo>

<ejemplo pregunta="Who are your clients?">
@de nada
@titular Names are for LinkedIn; the problems I solved, we can talk about right here.
@sigue What industries have you worked in? | What was your hardest project?
</ejemplo>
