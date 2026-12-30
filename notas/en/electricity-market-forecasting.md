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

## Project facts
- **Market**: Energy, wholesale market
- **Company**: Bravos Energía, for companies in the electricity market
- **Type of work**: Built between 2020 and 2021
- **My role**: I built the forecasts and models
- **Who it helps**: Companies with a limit they can’t go over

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

## What feeds the forecast
| Data | What it adds |
|---|---|
| Energy assigned | What the market gave each company |
| Meter readings | What was really used |
| Contracts | What is already agreed |
| Prices | What moves the debt the most |
| Account statements | What is already owed |

## History alone, or with outside data
| Method | What it sees | What it misses |
|---|---|---|
| History only | What usually happens | A sudden change in price |
| With regressors | Also what explains it | What nobody has recorded |
| Scenarios | Several possible futures | Which one will happen |

## In more detail
- **What is already known isn’t forecast**: Part of what a company will owe is already in its statements. The model takes it as given and only forecasts the rest. It’s simpler and leaves less room for error.
- **The end was a warning, not a chart**: A forecast nobody acts on is useless. What mattered was telling the company in time that it was getting close to its limit, so it could do something about it.

## Tools
Python · SQL · Time Series Forecasting · Econometrics

## See also
- [[real-time-credit-scoring|Real-Time Credit Scoring]]
- [[llm-evaluation-for-voice-ai|LLM Evaluation for Voice AI]]
- [[credit-risk-models-for-solar-energy|Credit Risk Models for Solar Energy]]
- [[audio-transcription-on-gpu|Audio Transcription on GPU]]
- [[collections-score|Collections Score]]
- [[activity-sensor-for-diabetes|Activity Sensor for Diabetes]]
