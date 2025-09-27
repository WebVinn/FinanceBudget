const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const jwt = require('jsonwebtoken');

function auth(req,res,next){
  const token = req.headers.authorization?.split(' ')[1];
  if(!token) return res.status(401).json({ ok:false });
  try{
    const jwtSecret = process.env.JWT_SECRET || 'fallback-secret-key';
    const decoded = jwt.verify(token, jwtSecret);
    req.user = decoded;
    next();
  }catch(e){ return res.status(401).json({ ok:false }); }
}

router.post('/', auth, async (req,res)=>{
  try {
    const { amount, date, category, note } = req.body;
    if (!amount || !category) {
      return res.status(400).json({ ok:false, message:'Amount and category required' });
    }
    const t = new Transaction({ userId:req.user._id, amount, date, category, note });
    await t.save();
    res.json({ ok:true, transaction:t });
  } catch (error) {
    res.status(500).json({ ok:false, message:'Failed to create transaction' });
  }
});

router.get('/', auth, async (req,res)=>{
  try {
    const { month } = req.query;
    if (!month) {
      return res.status(400).json({ ok:false, message:'Month parameter required' });
    }
    const [year, mon] = month.split('-').map(Number);
    const start = new Date(year, mon-1,1);
    const end = new Date(year, mon-1, new Date(year, mon,0).getDate(),23,59,59);
    const transactions = await Transaction.find({ userId:req.user._id, date:{ $gte:start, $lte:end }});
    res.json({ ok:true, transactions });
  } catch (error) {
    res.status(500).json({ ok:false, message:'Failed to fetch transactions' });
  }
});

module.exports = router;
