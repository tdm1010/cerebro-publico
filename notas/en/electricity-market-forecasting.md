---
id: electricity-market-forecasting
tipo: proyecto
titulo: Electricity Market Forecasting
resumen: To see a financial risk coming
origen: pagina
---

# Electricity Market Forecasting

## What it is
Companies in Mexico’s electricity market must keep a financial safety indicator within its limit. I built the forecasts and econometric models that warned early if it was going to be exceeded. I did it at Bravos Energía.

## The challenge
In Mexico’s electricity market, each company must keep a financial safety indicator within its limit. If it goes over, it has to act fast.

## What I did
- I built time series forecasts with regressors, which also use outside data that helps explain the result.
- I built statistical and econometric models for companies in the market.
- I automated the tasks around the market’s information system.
- I looked after the SQL databases that feed the models.

## Architecture, step by step
1. **What is already known**
   - The market (Prices and assignments): Published every day by the market’s information system. Next: Everything in one place.
   - Each company (Contracts and statements): What is already owed isn’t predicted: it is known. Next: Everything in one place.
2. **Database**
   - Everything in one place (SQL Server): With its history, which is what a forecast learns from. Next: The past and its causes.
3. **Models**
   - The past and its causes (Python + R): Time series that also look at prices and contracts, not only at their own history. Next: Several futures.
   - Several futures (Scenarios): What matters isn’t one exact number but the risk of going over the limit. Next: A warning with time to act.
4. **Alert**
   - A warning with time to act: The company finds out before getting close to its limit of financial obligations.

## Why it is built this way
It ends in an alert and not in a chart, because the goal was for someone to act in time.

## What was decided and why
- **Not only the past**: Prices and contracts explain a good part of the movement, so the models look at them too.
- **Several futures instead of one number**: What matters is the risk of going over the limit.

## Components
- **Time series with regressors**: Look for patterns in the past, with help from outside data.
- **Econometric models**: Measure how one thing moves another.
- **Python**: Runs the models and the automatic tasks.
- **SQL databases**: Keep the market’s data in order and ready to use.

## Result
The forecasts gave early warning of the financial risk.

## Tools
Python · SQL · Time Series Forecasting · Econometrics

## See also
- [[real-time-credit-scoring|Real-Time Credit Scoring]]
- [[llm-evaluation-for-voice-ai|LLM Evaluation for Voice AI]]
- [[credit-risk-models-for-solar-energy|Credit Risk Models for Solar Energy]]
- [[audio-transcription-on-gpu|Audio Transcription on GPU]]
- [[collections-score|Collections Score]]
- [[activity-sensor-for-diabetes|Activity Sensor for Diabetes]]
