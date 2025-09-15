import React, { useState } from "react";
import BalanceBox from "./BalanceBox";
import TransactionForm from "./Transactionform";
import TransactionsList from "./TransactionsList";
import ChartBox from "./ChartBox";
import "./ExpenseTracker.css";

const ExpenseTracker = ({ transactions, setTransactions }) => {
    const [showChart, setShowChart] = useState(false);
    return (
        <div className="tracker-container">
            <h1 className="title">Expense Tracker</h1>
            <BalanceBox transactions={transactions} setTransactions={setTransactions} />
            <TransactionForm transactions={transactions} setTransactions={setTransactions} />
            <h3>Transactions</h3>
            <TransactionsList transactions={transactions} setTransactions={setTransactions} />
            <button className="chart-btn" onClick={() => setShowChart(!showChart)}>
                {showChart ? "Hide Graph" : "Show Graph"}
            </button>
            {showChart && <ChartBox transactions={transactions} />}
        </div>
    );
};

export default ExpenseTracker;
