function getDaysInMonth(year, monthIndex){
  return new Date(year, monthIndex+1, 0).getDate();
}

function predictOverspend({ transactions, budget, targetDay, todayDate=new Date() }) {
  const year = todayDate.getFullYear();
  const monthIndex = todayDate.getMonth();
  const daysInMonth = getDaysInMonth(year, monthIndex);
  const start = new Date(year, monthIndex, 1);
  const end = new Date(year, monthIndex, todayDate.getDate(), 23,59,59);
  const transThisMonth = transactions.filter(t => {
    const d = new Date(t.date);
    return d >= start && d <= end;
  });
  const spentSoFar = transThisMonth.reduce((a,b)=>a + Number(b.amount),0);
  const daysElapsed = todayDate.getDate();
  const avgDaily = daysElapsed>0 ? (spentSoFar/daysElapsed) : 0;
  const projByTarget = avgDaily*targetDay;
  const projFullMonth = avgDaily*daysInMonth;
  const willOverspendByTarget = projByTarget>budget;
  const overspendAmount = Math.max(0, projByTarget-budget);
  return { spentSoFar, daysElapsed, avgDaily, projByTarget, projFullMonth, willOverspendByTarget, overspendAmount };
}
module.exports = { predictOverspend };
