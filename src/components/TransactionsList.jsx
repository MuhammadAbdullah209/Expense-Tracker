import React from "react";
import { useState } from "react";
const TransactionsList = ({ transactions }) => {
    const [cross, setCross] = useState(false)
    const [crossIncome, setCrossIncome] = useState(false)
    const HandleCross = () => {
        setCross(true)
    }
    const HandleCrossIncome = () => {
        setCrossIncome(true)
    }
    return (
        <div className="transactions-list">
            {transactions.map((t, index) => {
                if (t.debited > 0 && !cross) {
                    return (
                        <div key={index} className="transaction expense">
                            <span>{t.subject}</span>
                            <span>{t.debited_subject} - {t.debited}PKR</span>
                            <button onClick={HandleCross}>x</button>
                        </div>
                    );
                }
                if (t.credited > 0 && !crossIncome) {
                    return (
                        <div key={index} className="transaction income">
                            <span>{t.subject}</span>
                            <span>{t.credited_subject} = {t.credited}PKR</span>
                            <button onClick={HandleCrossIncome}>x</button>
                        </div>
                    );
                }
                return null;
            })}
        </div>
    );
};

export default TransactionsList;
