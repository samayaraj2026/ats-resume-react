import { rules } from "./atsRules";

export const evaluateCandidate = (c) => {


  let educationPass = false;
  if (c.cgpa <= 10) {
    educationPass = c.cgpa >= rules.minCGPA;       
  } else {
    educationPass = c.cgpa >= rules.minPercentage;  
  }

  const checks = {
    location:  rules.location.includes(c.location),
    education: educationPass,
    tenth:     c.tenth >= rules.minMarks,
    twelfth:   c.twelfth >= rules.minMarks,
    skills:    c.skills.length > 0 && c.skills[0] !== "Not listed",
  };

  const passedCount = Object.values(checks).filter(Boolean).length;
  const totalRules  = Object.keys(checks).length;

  return {
    checks,
    score:  Math.round((passedCount / totalRules) * 100),
    passed: passedCount >= 3,
  };
};