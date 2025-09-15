import React from "react";

const BalanceBox = ({ transactions }) => {
  const totalCredited = transactions.reduce(
    (sum, t) => sum + Number(t.credited),
    0
  );
  const totalDebited = transactions.reduce(
    (sum, t) => sum + Number(t.debited),
    0
  );
  const balance = totalCredited - totalDebited;
  return (
    <div className="balance-box">
      <h2>Current Balance</h2>
      <p className="balance">PKR-{balance}</p>
      <p>Total Credited: PKR-{totalCredited}</p>
      <p>Total Expense: PKR-{totalDebited}</p>
    </div>
  );
};

export default BalanceBox;
