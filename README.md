# ViniBank — Banking Dashboard

A simulated banking dashboard built with **React and Vite**, featuring a modern interface, reusable components, interactive financial operations, and responsive design.

This project is part of my Front-End development portfolio, where I apply and demonstrate my knowledge of React, JavaScript, CSS, component architecture, and state management.

## Preview

### Dashboard
![ViniBank Dashboard](screenshots/dashboard.png)

### Financial Analytics
![Financial Analytics](screenshots/financial-analytics.png)

### Virtual Card
![Virtual Card](screenshots/virtual-card.png)

## Technologies

- React
- JavaScript (ES6+)
- Vite
- HTML5
- CSS3
- Recharts
- Lucide React
- Git and GitHub

## Features

- Interactive banking dashboard.
- Deposit and withdrawal operations.
- Transaction validation and error handling.
- Transaction history with automatic updates.
- Balance visibility toggle.
- Local data persistence using a custom React Hook and LocalStorage.
- Financial analytics with dynamic charts.
- Reusable and modular React components.
- Responsive layout for desktop, tablet, and mobile.
- Accessible navigation and keyboard interactions.
- Lazy loading for the financial analytics component.

## Project Structure

```text
vinibank/
├── public/
├── screenshots/
│   ├── dashboard.png
│   ├── financial-analytics.png
│   └── virtual-card.png
├── src/
│   ├── components/
│   │   ├── FinancialAnalytics.jsx
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── TransactionHistory.jsx
│   │   └── VirtualCard.jsx
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── pages/
│   │   └── Dashboard.jsx
│   ├── utils/
│   │   └── formatCurrency.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Viniboyfull/vinibank.git
```

2. Navigate to the project directory:

```bash
cd vinibank
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL provided by Vite in your browser.

### Production Build

To generate an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Development Status

**Front-End milestone completed.**

The current version focuses on the client-side banking dashboard and its interactive features.

Future development plans include:

- Back-End development with Node.js and Express.
- REST API integration.
- PostgreSQL database.
- User registration and authentication.
- Individual customer accounts.

## Important Note

ViniBank is a fictional banking application developed for educational and portfolio purposes.

It does not connect to real financial institutions, process real payments, or provide real banking services. Data is currently stored locally in the browser using LocalStorage.

## Author

**Vinicius Leocadio Teodoro**

- GitHub: [@Viniboyfull](https://github.com/Viniboyfull)
---

Built as a learning project to practice and demonstrate Front-End development skills.