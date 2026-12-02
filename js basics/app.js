// Smart grade calculator

const testScores = [8, 10, 6, 3, 15];

for (const testScore of testScores) {
  let score = testScore;

  // Guard against invalid input
  if (score < 0 || score > 10) {
    console.log(`Error: Score ${score} is outside the 0–10 range`);
  } else {
    let grade;

    if (score >= 9) {
      grade = "A";
    } else if (score >= 7) {
      grade = "B";
    } else if (score >= 5) {
      grade = "C";
    } else {
      grade = "F";
    }

    const passed = score >= 5;
    const status = passed ? "Pass" : "Fail";

    console.log(`Score: ${score} — Grade: ${grade} — Status: ${status}`);
  }
}

// Test output:
// Score: 8 — Grade: B — Status: Pass
// Score: 10 — Grade: A — Status: Pass
// Score: 6 — Grade: C — Status: Pass
// Score: 3 — Grade: F — Status: Fail
// Error: Score 15 is outside the 0–10 range

function getDayName(dayNumber) {
  let dayName;

  switch (dayNumber) {
    case 1:
      dayName = "Monday";
      break;
    case 2:
      dayName = "Tuesday";
      break;
    case 3:
      dayName = "Wednesday";
      break;
    case 4:
      dayName = "Thursday";
      break;
    case 5:
      dayName = "Friday";
      break;
    case 6:
      dayName = "Saturday";
      break;
    case 7:
      dayName = "Sunday";
      break;
    default:
      dayName = "Invalid day number";
  }

  return dayName;
}

console.log(`Day 1: ${getDayName(1)}`);
console.log(`Day 5: ${getDayName(5)}`);
console.log(`Day 7: ${getDayName(7)}`);
