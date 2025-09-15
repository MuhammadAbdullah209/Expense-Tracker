import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const ChartBox = ({ transactions }) => {
  const totalIncome = transactions
    .filter(t => t.credited && !isNaN(t.credited))
    .reduce((sum, t) => sum + Number(t.credited), 0);
  const totalExpense = transactions
    .filter(t => t.debited && !isNaN(t.debited))
    .reduce((sum, t) => sum + Number(t.debited), 0);
  const data = [
    { name: "Income", value: totalIncome, color: "#4CAF50" },
    { name: "Expense", value: totalExpense, color: "#F44336" },
  ];
  return (
    <div className="chart-container">
      <PieChart width={400} height={300}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default ChartBox;
