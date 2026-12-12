# Expense Tracker

A lightweight React application for tracking personal spending and viewing totals in different currencies.

[Live demo](https://expense-tracker-olive-xi-61.vercel.app)

## Features

- Add and delete expenses with a name, USD amount and category.
- View total spending and a category-wise breakdown.
- Convert the total to USD, EUR, GBP, INR or JPY using an external exchange-rate API.
- Display loading and error states for exchange-rate requests.

## Tech stack

React 19, JavaScript, Vite, CSS and ExchangeRate-API.

## Getting started

Requires a Node.js version compatible with Vite 7.

```bash
git clone https://github.com/yatinkaushik/Expense_tracker.git
cd Expense_tracker
npm ci
npm run dev
```

Open the local URL printed by Vite.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

## Implementation

The application uses React state to manage expenses and the selected currency. The summary is derived from the expense list, and exchange rates are fetched from a public HTTP API.

## Current limitations

Expenses are stored in memory and reset on reload. There is no backend, account system or persistent storage. Currency conversion depends on the availability of the external API. This is a frontend learning project, not a financial accounting system.
