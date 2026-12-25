---
id: demo-lakehouse-analyst
tipo: demo
titulo: Lakehouse Analyst demo
resumen: Ask the data of three invented companies, then switch roles
origen: a mano
---

# Lakehouse Analyst demo

It is a copy you can try of the [[lakehouse-analyst-agent|Lakehouse Analyst Agent]]. It does the same as the original, on a lighter architecture.

## What you can do
- Pick one of three invented companies: an online store, a pharmacy chain or a medical studies clinic. Each has 6 tables; the largest has over 145,000 rows.
- Ask in plain language. The agent checks the tables, writes the SQL, really runs it and explains the result.
- Switch roles (viewer, analyst or administrator) and ask the same thing. What your role can’t see doesn’t show up.
- Open “How I got this answer” to see every step and the SQL.

## How it is built
1. The page sends the question, the company and the role to a function on Vercel.
2. Claude decides which tables to check and writes the query.
3. The database (SQLite) applies the permissions by column. If the query asks for a column the role can’t see, the database denies it.
4. The table you see comes straight from the query. The AI doesn’t retype it.

## What is the same and what is not
The important parts are the same: same kind of questions, same three kinds of company, permissions by column and the SQL in plain sight. In the original the data lives in Amazon S3 with Apache Iceberg, Athena runs the query and Lake Formation sets the permissions. Here everything fits in one function, so it costs nothing to keep running.

## The data
Products, medicines and machines are well known; sales, customers, patients and prices are invented. A program creates them from a fixed seed, so it always gives the same numbers. It runs until November 30, 2026.
