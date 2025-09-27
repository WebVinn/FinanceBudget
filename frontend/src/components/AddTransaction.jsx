import React, {useState} from 'react';

export default function AddTransaction({reload}){
  const [amount,setAmount] = useState('');
  const [category,setCategory] = useState('');
  const [note,setNote] = useState('');
  async function addTransaction(e){
    e.preventDefault();
    const token = localStorage.getItem('token');
    await fetch('http://localhost:5000/api/transactions',{
      method:'POST',
      headers:{ 'Content-Type':'application/json', Authorization:'Bearer '+token },
      body: JSON.stringify({ amount,date:new Date(),category,note })
    });
    setAmount(''); setCategory(''); setNote('');
    reload();
  }
  return (
    <form onSubmit={addTransaction}>
      <input type="number" placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)} required/>
      <input type="text" placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} required/>
      <input type="text" placeholder="Note" value={note} onChange={e=>setNote(e.target.value)} required/>
      <button type="submit">Add</button>
    </form>
  );
}
