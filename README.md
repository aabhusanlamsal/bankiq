# BankIQ — AI Data Analyst Platform

## 📌 Executive Summary
**BankIQ** is a production-grade AI-powered data analysis platform specifically engineered for the banking sector. It provides a secure, intuitive interface for non-technical users to query sensitive financial data using natural language, automatically converting those queries into safe, optimized MySQL statements.

---

## 🏗️ Architecture Design
The platform uses a **Next.js 16** architecture, prioritizing data security and visualization performance.

### Data Flow
1. **User Query**: NL query sent from Dashboard.
2. **SQL Generation**: Patterns are matched in `lib/sqlGenerator.ts`.
3. **Security Check**: `lib/security.ts` blocks harmful commands and masks PII.
4. **Execution**: Mock (or real) MySQL data is retrieved via `lib/mockDb.ts`.
5. **Insights**: Results are visualized using `Recharts` and available for CSV/Excel export.

---

## 📂 Project Structure Overview
- **`src/app/`**: API routes and main page layouts.
- **`src/components/`**: UI building blocks (KPIs, Charts, Table, Input).
- **`src/lib/`**: Business logic (SQL generation, Security, Export).
- **`src/app/globals.css`**: Design system (Banking Dark Mode).

---

## 🛡️ Security Pillars
- **Read-Only**: Strict rejection of non-SELECT statements.
- **Injection Protection**: Sanitized inputs.
- **PII Masking**: Sensitive fields are hidden/masked before display.
- **LIMIT Enforcement**: Prevents large data extraction.

---

## 👤 User Instructions
1. Open the dashboard at [http://localhost:3000](http://localhost:3000).
2. Type your question in plain English into the **Query Box**.
3. Use **Quick Queries** on the sidebar for instant analysis.
4. Switch between **Table**, **Chart**, and **SQL** views in the results panel.
5. Export data to **CSV** or **Excel** as needed.

---

## 🛠️ Setup
1. `npm install`
2. `npm run dev`
3. Visit `localhost:3000`
