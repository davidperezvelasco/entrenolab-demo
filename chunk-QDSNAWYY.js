// projects/trainlab/src/app/core/team-stats.ts
function matchResult(match) {
  if (!match.played) return null;
  if (match.goalsFor > match.goalsAgainst) return "W";
  if (match.goalsFor < match.goalsAgainst) return "L";
  return "D";
}
function attendanceSummary(records) {
  let present = 0;
  let absent = 0;
  for (const record of records) {
    if (!record) continue;
    for (const value of Object.values(record)) {
      if (value) present += 1;
      else absent += 1;
    }
  }
  const total = present + absent;
  return { present, absent, total, rate: total > 0 ? Math.round(present / total * 100) : null };
}
function matchSummary(matches) {
  const played = matches.filter((m) => m.played).sort((a, b) => a.date.localeCompare(b.date));
  let wins = 0;
  let draws = 0;
  let losses = 0;
  let goalsFor = 0;
  let goalsAgainst = 0;
  for (const match of played) {
    goalsFor += match.goalsFor;
    goalsAgainst += match.goalsAgainst;
    const result = matchResult(match);
    if (result === "W") wins += 1;
    else if (result === "L") losses += 1;
    else if (result === "D") draws += 1;
  }
  return {
    played: played.length,
    wins,
    draws,
    losses,
    goalsFor,
    goalsAgainst,
    points: wins * 3 + draws,
    form: played.map(matchResult).filter((r) => r !== null).reverse()
  };
}
function chargePaid(chargeId, payments) {
  return payments.filter((payment) => payment.chargeId === chargeId).reduce((sum, payment) => sum + payment.amountCents, 0);
}
function financeSummary(charges, payments, expenses) {
  const activeCharges = charges.filter((charge) => !charge.cancelled);
  const charged = activeCharges.reduce((sum, charge) => sum + charge.amountCents, 0);
  const validChargeIds = new Set(activeCharges.map((charge) => charge.id));
  const collected = payments.filter((payment) => validChargeIds.has(payment.chargeId)).reduce((sum, payment) => sum + payment.amountCents, 0);
  const expensesTotal = expenses.reduce((sum, expense) => sum + expense.amountCents, 0);
  return {
    charged,
    collected,
    pending: Math.max(0, charged - collected),
    expenses: expensesTotal,
    balance: collected - expensesTotal
  };
}
function trainingAttendance(sessions) {
  return attendanceSummary(sessions.map((session) => session.attendance));
}
function matchAttendance(matches) {
  return attendanceSummary(matches.map((match) => match.attendance));
}
function nextMatch(matches) {
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  return [...matches].filter((match) => !match.played && match.date >= today).sort((a, b) => a.date.localeCompare(b.date))[0] ?? null;
}

export {
  matchResult,
  matchSummary,
  chargePaid,
  financeSummary,
  trainingAttendance,
  matchAttendance,
  nextMatch
};
