const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const User = require('../models/User');

router.post('/register', async (req,res)=>{
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ ok:false, message:'Email and password required' });
    }
    const hash = await bcrypt.hash(password, 10);
    const user = new User({ email, passwordHash: hash });
    await user.save();
    res.json({ ok:true, message:'User registered' });
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({ ok:false, message:'Email already exists' });
    } else {
      res.status(500).json({ ok:false, message:'Registration failed' });
    }
  }
});

router.post('/login', async (req,res)=>{
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ ok:false, message:'Email and password required' });
    }
    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({ ok:false, message:'User not found' });
    const match = await bcrypt.compare(password, user.passwordHash);
    if(!match) return res.status(400).json({ ok:false, message:'Invalid password' });
    const jwtSecret = process.env.JWT_SECRET || 'fallback-secret-key';
    const token = jwt.sign({ _id:user._id }, jwtSecret, { expiresIn:'7d' });
    res.json({ ok:true, token });
  } catch (error) {
    res.status(500).json({ ok:false, message:'Login failed' });
  }
});

module.exports = router;
