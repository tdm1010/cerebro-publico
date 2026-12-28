---
id: audio-transcription-on-gpu
tipo: proyecto
titulo: Audio Transcription on GPU
resumen: Two audios at once, on the same card
claves: audio, transcription, transcripcion, gpu, parallel, paralelo, speech, calls, llamadas, diarization, diarizacion, whisper, torchserve, memoria, lotes
origen: pagina
---

# Audio Transcription on GPU

## What it is
A company that analyzes calls processed one audio at a time, and part of the card’s memory was left unused. I led the test that fit two at once: a batch of 50 audios went from 79 to 52 minutes. Dates: 2025.

## The challenge
They wanted to go faster without buying more machines and without running out of memory.

## What I did
- I led the project.
- We measured each stage: transcribing, aligning words and telling who is speaking.
- We reduced how much each copy of the model takes at a time, so that two would fit.
- We set the limit at two: with three, the memory ran out.

## Architecture, step by step
1. **The calls**
   - The day’s audio files (Amazon S3): With a list that says which ones to process. Next: Hands them out one by one.
2. **The distribution**
   - Hands them out one by one (SageMaker Batch): It turns on for the batch and turns off at the end. Next: First copy, Second copy.
3. **A single graphics card**
   - First copy (TorchServe): It has its own copy of the models. Next: They share the GPU.
   - Second copy (TorchServe): It fits because the batch size went down. With a third one, the memory ran out. Next: They share the GPU.
   - They share the GPU (NVIDIA T4): Before, half of the memory was unused. Next: The text, and who said it.
4. **What comes out**
   - The text, and who said it (Transcription and speakers): Three steps: write, place each word in time and separate the voices. Next: Time and memory, measured.
   - Time and memory, measured (CloudWatch): Batch by batch, before and after.

## Why it is built this way
Each audio takes longer, but two go at the same time and the batch finishes sooner. That is why the batch is measured, not each audio.

## What was decided and why
- **Two copies and not three**: With three, the memory ran out.
- **To grow, more machines**: And not more copies in the same one.
- **Long audios, on their own**: The memory they use depends on their duration.

## What went wrong and how it was solved
- **The problem wasn’t the calculation**: A good part of the time went into reading and loading, with the card waiting.

## Result
With 10 audios it took 21% less time, and with 50, 34% less, with no memory failures. We also said the uncomfortable part: moving to that service wasn’t cheaper than the server they already had.

## Numbers
- **−34%** time, with 50 audios

## What I learned
Each audio took longer, and still the batch finished sooner. You have to measure what matters to the business.

## Tools
Amazon SageMaker · Docker · TorchServe · Amazon S3 · Amazon CloudWatch

## See also
- [[real-time-credit-scoring|Real-Time Credit Scoring]]
- [[llm-evaluation-for-voice-ai|LLM Evaluation for Voice AI]]
- [[electricity-market-forecasting|Electricity Market Forecasting]]
- [[credit-risk-models-for-solar-energy|Credit Risk Models for Solar Energy]]
- [[collections-score|Collections Score]]
- [[activity-sensor-for-diabetes|Activity Sensor for Diabetes]]
