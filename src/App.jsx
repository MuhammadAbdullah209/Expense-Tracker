import ExpenseTracker from "./components/ExpenseTracker";
import './App.css'
import { useState } from "react";
function App() {
  const [transactions, setTransactions] = useState([]);

  return (
    <div>
      <ExpenseTracker transactions={transactions} setTransactions={setTransactions} />
    </div>
  );
}

export default App
