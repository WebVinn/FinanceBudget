import React, {useEffect, useState} from 'react';

export default function PredictionCard(){
  const [data,setData] = useState(null);

  useEffect(()=>{
    async function fetchData(){
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/predict?targetDay=20',{
        headers:{ Authorization:'Bearer '+token }
      });
      const json = await res.json();
      setData(json);
    }
    fetchData();
  },[]);

  if(!data) return <div>Loading prediction...</div>;
  if(!data.ok) return <div>Error fetching prediction</div>;

  return (
    <div style={{border:'1px solid gray', padding:'10px', margin:'10px', borderRadius:'5px'}}>
      <h3>Budget Prediction</h3>
      <p>Budget: ₹{data.budget}</p>
      <p>Spent so far: ₹{data.spentSoFar.toFixed(2)}</p>
      <p>Projected by 20th: ₹{data.projByTarget.toFixed(2)}</p>
      {data.willOverspendByTarget ? (
        <p style={{color:'red'}}>⚠️ You will overspend by ₹{data.overspendAmount.toFixed(2)}</p>
      ) : <p style={{color:'green'}}>✅ You are on track</p>}
    </div>
  );
}
