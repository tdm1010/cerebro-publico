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

## Project facts
- **Market**: Call analytics
- **Company**: A company that analyzes phone calls
- **Type of work**: Proof of concept, built and measured
- **My role**: I led the project
- **Size**: Batches of 10 and 50 audios on one 16 GB card
- **Who it helps**: Teams paying for a graphics card that is half empty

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
- **The problem wasn’t the calculation**: Measuring each stage showed that a good part of the time went into reading and loading, with the card waiting. With two copies of the model, that wait gets used.

## Result
With 10 audios it took 21% less time, and with 50, 34% less, with no memory failures. We also compared the cost, so the company could decide with both facts: that service wasn’t cheaper than the server it already had.

## Numbers
- **−34%** time, with 50 audios
- **19 → 15 min** for a batch of 10 audios
- **2** copies of the model on one card
- **0** memory failures with two copies

## What I learned
Each audio took longer, and still the batch finished sooner. You have to measure what matters to the business.

## What changed on the same card
| Setting | Before | After |
|---|---|---|
| Copies of the model | 1 | 2 |
| Requests at the same time | 1 | 2 |
| Audio pieces per step | 32 | 1 |
| Memory used, of 16 GB | 7.7 GB | About 14.5 GB |
| Average time per audio | 30.8 s | 63.3 s |

## Where the time of one audio goes
| Stage | Seconds | What it does |
|---|---|---|
| Loading the models | 14.2 | Prepares everything before the first audio |
| Transcribing | 9.9 | Turns voice into text |
| Aligning | 3.1 | Places each word in time |
| Separating speakers | 10.0 | Tells who said what |

## In more detail
- **Two settings had to change together**: Adding a second copy of the model wasn’t enough. The service was still sending one audio at a time, so the second copy had nothing to do. It also had to be told to send two requests at once. Changing only one of the two gave no improvement.
- **How the memory was freed**: Each copy processed 32 pieces of audio at a time and used 7.7 GB. Two copies like that ran out of memory. Processing one piece at a time makes each copy slower, but it takes less space when working, and that is why both fit in the same card.
- **Why a bigger batch gained more**: With 10 audios the time went from 19 to 15 minutes, below the 30% improvement the team expected. With 50 it went past that goal. Starting the machine and loading the models takes the same time in both cases, so it weighs less when there is more work.
- **What to check before going to production**: The test measured time and memory. Before taking the change to production, the recommendation is to compare the text with the same audios, to confirm it is still just as accurate after processing smaller pieces, and to add a test that mixes short and long calls.
- **What more machines change**: Splitting the batch among several machines finishes it sooner, but each audio costs about the same, because every machine is paid for the time it works. Another option is a larger card, with 24 GB, which could hold more work at once.

## Tools
Amazon SageMaker · Docker · TorchServe · Amazon S3 · Amazon CloudWatch

## See also
- [[real-time-credit-scoring|Real-Time Credit Scoring]]
- [[llm-evaluation-for-voice-ai|LLM Evaluation for Voice AI]]
- [[electricity-market-forecasting|Electricity Market Forecasting]]
- [[credit-risk-models-for-solar-energy|Credit Risk Models for Solar Energy]]
- [[collections-score|Collections Score]]
- [[activity-sensor-for-diabetes|Activity Sensor for Diabetes]]
