const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const Budget = require('../models/Budget');
const jwt = require('jsonwebtoken');
const { predictOverspend } = require('../utils/predict');

function auth(req,res,next){
  const token = req.headers.authorization?.split(' ')[1];
  if(!token) return res.status(401).json({ ok:false });
  try{
    const jwtSecret = process.env.JWT_SECRET || 'fallback-secret-key';
    req.user = jwt.verify(token, jwtSecret);
    next();
  }catch(e){ return res.status(401).json({ ok:false }); }
}

router.get('/', auth, async (req,res)=>{
  const targetDay = Number(req.query.targetDay || 20);
  const today = new Date();
  const monthStr = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}`;
  try{
    const budgetDoc = await Budget.findOne({ userId:req.user._id, month:monthStr });
    const budget = budgetDoc ? budgetDoc.totalBudget : 0;
    const transactions = await Transaction.find({ userId:req.user._id, date: { $gte: new Date(today.getFullYear(), today.getMonth(),1), $lte: today } });
    const result = predictOverspend({ transactions, budget, targetDay, todayDate:today });
    res.json({ ok:true, budget, ...result });
  }catch(err){ res.status(500).json({ ok:false, error:err.message }); }
});

module.exports = router;
