
import { useState, lazy, Suspense } from "react";

import VirtualCard from "../components/VirtualCard";
import useLocalStorage from "../hooks/useLocalStorage";
import TransactionHistory from "../components/TransactionHistory";
import formatCurrency from "../utils/formatCurrency";

import { Eye, EyeOff } from "lucide-react";

// Lazy loading for Financial Analytics
const FinancialAnalytics = lazy(() =>
  import("../components/FinancialAnalytics")
);

// Initial Transactions
  
const initialTransactions = [
  {
    id: 1,
    name: "Netflix",
    amount: -15.99,
    date: "November 05, 2026"
  },
  {
    id: 2,
    name: "Salary Payment",
    amount: 3500,
    date: "November 03, 2026"
  },
  {
    id: 3,
    name: "Amazon",
    amount: -89.90,
    date: "November 01, 2026"
  }
];


function Dashboard() {

  // Account State
  const [balance, setBalance] = useLocalStorage(
    "vinibank_balance",
    25000,
    isValidBalance
  );

  const [transactions, setTransactions] = useLocalStorage(
    "vinibank_transactions",
    initialTransactions,
    isValidTransactions
  );

  // Input State
  const [amount, setAmount] = useState("");

  // Feedback State
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // Visibility State
  const [showBalance, setShowBalance] = useState(true);


  // Transaction Handler
  function handleTransaction(type, value) {

  if (!Number.isFinite(value) || value <= 0) {
    setMessage("Enter a valid transaction amount.");
    setMessageType("error");
    return;
  }

  const transactionName = type === "deposit" ? "Deposit" : "Withdrawal";

  const transactionAmount = type === "deposit" ? value : -value;

  if (type === "deposit") {

    setBalance(currentBalance => currentBalance + value);

  } else {

    if (value > balance) {
      setMessage("Insufficient funds!");
      setMessageType("error");
      return;
    }

    setBalance(currentBalance => currentBalance - value);
  }

  setTransactions(currentTransactions => [
    {
      id: Date.now(),
      name: transactionName,
      amount: transactionAmount,
      date: new Date().toLocaleDateString("en-US")
    },
    ...currentTransactions
  ]);

  setAmount("");

  setMessage(
    type === "deposit"
      ? "Deposit completed successfully!"
      : "Withdrawal completed successfully!"
  );

  setMessageType("success");
}

  return (
    <main className="dashboard">

      
<section 
  className="balance-card"
  aria-labelledby="balance-title"
  >

  <div className="balance-header">
    <p id="balance-title">Available Balance</p>

    <button
      type="button"
      className="balance-toggle"
      onClick={() => setShowBalance(current => !current)}
      aria-label={showBalance ? "Hide balance" : "Show balance"}
    >
      {showBalance ? <Eye size={22} /> : <EyeOff size={22} />}
    </button>
  </div>

  <h1>
    {showBalance ? formatCurrency(balance) : "••••••••"}
  </h1>

  <span>USD Account</span>

</section>

<section className="card-section" aria-labelledby="card-title">

  <h2 id="card-title">My Virtual Card</h2>

  <VirtualCard />

</section>


      <section className="bank-operations" aria-labelledby="operations-title">

        <h2 id="operations-title">Banking Operations</h2>

        <label htmlFor="transaction-amount">
          Transaction amount (USD)
        </label>
        
        <input
        id="transaction-amount"
        name="amount"
        type="number"
        placeholder="Enter amount in USD"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        min="0.01"
        step="0.01"
        />

        <div className="operation-buttons">

          <button
            type="button"
            onClick={() => handleTransaction("deposit", Number(amount))}
          >
            Deposit
          </button>

          <button
            type="button"
            onClick={() => handleTransaction("withdraw", Number(amount))}
          >
            Withdraw
          </button>

        </div>

        <p
          className={messageType}
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {message}
        </p>

      </section>

      <Suspense fallback={<p>Loading financial analytics...</p>}>
        <FinancialAnalytics transactions={transactions} />
      </Suspense>

      <TransactionHistory
        transactions={transactions}
        formatCurrency={formatCurrency}
      />

    </main>
  );
}

// Balance Validation
  const isValidBalance = value =>
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0;

  // Transaction Validation
  const isValidTransactions = transactions =>
    Array.isArray(transactions) &&
    transactions.every(transaction =>
    transaction &&
    Number.isFinite(transaction.id) &&
    typeof transaction.name === "string" &&
    typeof transaction.amount === "number" &&
    Number.isFinite(transaction.amount) &&
    typeof transaction.date === "string"
  );

export default Dashboard;
