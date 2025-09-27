const mongoose = require('mongoose');
const BudgetSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  month: String,
  totalBudget: Number,
  categories: [{ name: String, budget: Number }],
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Budget', BudgetSchema);
