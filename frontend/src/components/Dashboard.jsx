import React, { useEffect, useState } from 'react';
import AddTransaction from './AddTransaction';
import PredictionCard from './PredictionCard';

export default function Dashboard(){
  const [transactions,setTransactions] = useState([]);
  const [budget,setBudget] = useState(20000); // example default

  // fetch transactions from backend
  async function loadTransactions(){
    const token = localStorage.getItem('token');
    const res = await fetch('http://localhost:5000/api/transactions?month=2025-09', {
      headers:{ Authorization:'Bearer '+token }
    });
    const data = await res.json();
    if(data.ok) setTransactions(data.transactions);
  }

  useEffect(()=>{ loadTransactions(); },[]);

  return (
    <div style={{padding:'20px'}}>
      <PredictionCard />
      <AddTransaction reload={loadTransactions}/>
      <h3>Transactions:</h3>
      <ul>
        {transactions.map(t=><li key={t._id}>{t.date.split('T')[0]} - ₹{t.amount} - {t.category} - {t.note}</li>)}
      </ul>
    </div>
  );
}
