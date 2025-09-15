import React, { useEffect, useState } from "react";


const TransactionForm = ({ transactions, setTransactions }) => {

    const [formdata, setFormData] = useState({
        subject: "",
        credited_subject: "",
        debited_subject: "",
        credited: 0,
        debited: 0
    })
    const HandleChange = (e) => {
        const { name, value } = e.target
        console.log(formdata)
        setFormData((prev) => ({
            ...prev,
            [name]: value
        })
        )
    }
    const addTransaction = () => {
        if (/^\d+$/.test(formdata.subject)) return (alert("Invalid Subject"), setFormData({
            subject: "",
            credited_subject: "",
            debited_subject: "",
            credited: 0,
            debited: 0
        }));
        if (/^\d+$/.test(formdata.credited_subject)) return (alert("Invalid Subject"), setFormData({
            subject: "",
            credited_subject: "",
            debited_subject: "",
            credited: 0,
            debited: 0
        }));
        if (/^\d+$/.test(formdata.debited_subject)) return (alert("Invalid Subject"), setFormData({
            subject: "",
            credited_subject: "",
            debited_subject: "",
            credited: 0,
            debited: 0
        }));
        if (transactions.length === 0) {
            if (formdata.credited > 0) {
                setTransactions(prev => ([...prev, formdata]))
                setFormData({
                    subject: "",
                    credited_subject: "",
                    debited_subject: "",
                    credited: 0,
                    debited: 0
                })
            }
            else {
                setFormData({
                    subject: "",
                    credited_subject: "",
                    debited_subject: "",
                    credited: 0,
                    debited: 0
                }),
                    alert("Insuffient Credit!")
            }
        }
        if (transactions.length > 0) {
            setTransactions(prev => ([...prev, formdata]))
            setFormData({
                subject: "",
                credited_subject: "",
                debited_subject: "",
                credited: 0,
                debited: 0
            })
        }
        console.log("Adding", formdata)
    }
    useEffect(() => {
        console.log("Transactions array updated:", transactions);
    }, [transactions]);

    const HandleSubmit = (e) => {
        e.preventDefault()
        addTransaction()
    }
    return (
        <><form className="transaction-form" onSubmit={HandleSubmit}>
            <div className="transaction-inputs">
                <input
                    type="text"
                    value={formdata.subject}
                    placeholder="Transaction Subject"
                    name="subject"
                    required
                    onChange={HandleChange} />
                <input
                    type="text"
                    value={formdata.credited_subject}
                    placeholder="Credited Subject"
                    name="credited_subject"
                    onChange={HandleChange} />
                <input
                    type="number"
                    value={formdata.credited}
                    placeholder="Amount Credited"
                    name="credited"
                    onChange={HandleChange} />
                <input
                    type="text"
                    value={formdata.debited_subject}
                    placeholder="Debited Subject"
                    name="debited_subject"
                    onChange={HandleChange} />
                <input
                    type="number"
                    value={formdata.debited}
                    placeholder="Amount Deducted"
                    name="debited"
                    onChange={HandleChange} />
                <button type="submit">Add Transaction</button>
            </div>
        </form></>
    );
};

export default TransactionForm;
