---
id: electricity-market-forecasting
tipo: proyecto
titulo: Electricity Market Forecasting
resumen: Models to plan ahead
origen: pagina
---

# Electricity Market Forecasting

## What it is
Companies in Mexico’s electricity market need to plan ahead. I built the time series forecasts and the econometric models they used, and looked after the databases that feed them. I did it at Bravos Energía.

## The challenge
Companies in Mexico’s electricity market need to plan ahead, and for that they need to estimate what comes next.

## What I did
- I built time series forecasts with regressors, which also use outside data that helps explain the result.
- I built statistical and econometric models for companies in the market.
- I automated the tasks around the market’s information system.
- I looked after the SQL databases that feed the models.

## Architecture, step by step
1. The electricity market’s data
2. Databases keep it in order (SQL)
3. Two kinds of model: Forecasts with outside data (Time series); What moves the market (Econometrics)
4. Companies plan ahead

## Why it is built this way
One model estimates what comes next, and the other explains why. To plan, you need both.

## Components
- **Time series with regressors**: Look for patterns in the past, with help from outside data.
- **Econometric models**: Measure how one thing moves another.
- **Python**: Runs the models and the automatic tasks.
- **SQL databases**: Keep the market’s data in order and ready to use.

## Result
Companies in the market used the forecasts to plan.

## Tools
Python · SQL · Time Series Forecasting · Econometrics

## See also
- [[real-time-credit-scoring|Real-Time Credit Scoring]]
- [[llm-evaluation-for-voice-ai|LLM Evaluation for Voice AI]]
