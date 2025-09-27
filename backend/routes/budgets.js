const express = require('express');
const router = express.Router();
const Budget = require('../models/Budget');
const jwt = require('jsonwebtoken');

// Simple auth middleware
function auth(req,res,next){
  const token = req.headers.authorization?.split(' ')[1];
  if(!token) return res.status(401).json({ ok:false });
  try{
    const jwtSecret = process.env.JWT_SECRET || 'fallback-secret-key';
    const decoded = jwt.verify(token, jwtSecret);
    req.user = decoded;
    next();
  }
  catch(e){ return res.status(401).json({ ok:false }); }
}

router.post('/', auth, async (req,res)=>{
  try {
    const { month, totalBudget, categories } = req.body;
    if (!month || totalBudget === undefined) {
      return res.status(400).json({ ok:false, message:'Month and totalBudget required' });
    }
    let budget = await Budget.findOne({ userId:req.user._id, month });
    if(budget){
      budget.totalBudget = totalBudget;
      budget.categories = categories;
      await budget.save();
    } else {
      budget = new Budget({ userId:req.user._id, month, totalBudget, categories });
      await budget.save();
    }
    res.json({ ok:true, budget });
  } catch (error) {
    res.status(500).json({ ok:false, message:'Failed to save budget' });
  }
});

router.get('/:month', auth, async (req,res)=>{
  try {
    const budget = await Budget.findOne({ userId:req.user._id, month:req.params.month });
    res.json({ ok:true, budget });
  } catch (error) {
    res.status(500).json({ ok:false, message:'Failed to fetch budget' });
  }
});

module.exports = router;
