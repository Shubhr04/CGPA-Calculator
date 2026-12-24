// rows: [{credits, points}]; prev: earlier semesters' CGPA and total credits
function cgpa(rows, prevCgpa = 0, prevCredits = 0) {
  const credits = rows.reduce((s, r) => s + r.credits, 0);
  const points = rows.reduce((s, r) => s + r.credits * r.points, 0);
  return {
    sgpa: credits ? points / credits : null,
    cgpa: credits + prevCredits ? (points + prevCgpa * prevCredits) / (credits + prevCredits) : null,
  };
}

// target is a whole percentage from 1 to 99
function attendance(attended, total, target) {
  const short = target * total - 100 * attended;
  return {
    percent: (100 * attended) / total,
    need: short > 0 ? Math.ceil(short / (100 - target)) : 0,
    canMiss: short < 0 ? Math.floor(-short / target) : 0,
  };
}

if (typeof module !== "undefined") module.exports = { cgpa, attendance };
