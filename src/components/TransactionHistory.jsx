function TransactionHistory({ transactions, formatCurrency }) {

  return (
    <section
      className="transactions"
      aria-labelledby="transactions-title"
    >
      <h2 id="transactions-title">Recent Transactions</h2>

      <ul className="transactions-list">

        {transactions.map((transaction) => (

          <li className="transaction" key={transaction.id}>

            <div>
              <strong>{transaction.name}</strong>
              <p>{transaction.date}</p>
            </div>

            <span
              className={
                transaction.amount > 0 ? "income" : "expense"
              }
              aria-label={`${transaction.amount > 0 ? "Income" : "Expense"}: ${formatCurrency(Math.abs(transaction.amount))}`}
            >
              {transaction.amount > 0 ? "+ " : "- "}
              {formatCurrency(Math.abs(transaction.amount))}
            </span>

          </li>

        ))}

      </ul>
    </section>
  );
}

export default TransactionHistory;