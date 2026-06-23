
// ===============================
// INPUT VALIDATION
// ===============================
function validateInput(data) {
  const {
    age,
    weight,
    height,
    systolic,
    diastolic,
  } = data;

  if (age <= 0) {
    throw new Error("Age must be greater than 0");
  }

  if (weight <= 0) {
    throw new Error("Weight must be greater than 0");
  }

  if (height <= 0) {
    throw new Error("Height must be greater than 0");
  }

  if (systolic <= 0 || diastolic <= 0) {
    throw new Error("Blood pressure values must be greater than 0");
  }
}

// ===============================
// BMI CALCULATION
// ===============================
function calculateBMI(weight, height) {
  return Number((weight / (height * height)).toFixed(1));
}

// ===============================
// BMI CLASSIFICATION
// ===============================
function getBMIStatus(bmi) {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal Weight";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

// ===============================
// BLOOD PRESSURE CLASSIFICATION
// ===============================
function getBloodPressureStatus(systolic, diastolic) {
  if (systolic > 180 || diastolic > 120) {
    return "Hypertensive Crisis";
  }

  if (systolic >= 140 || diastolic >= 90) {
    return "Stage 2 Hypertension";
  }

  if (
    (systolic >= 130 && systolic <= 139) ||
    (diastolic >= 80 && diastolic <= 89)
  ) {
    return "Stage 1 Hypertension";
  }

  if (systolic >= 120 && diastolic < 80) {
    return "Elevated";
  }

  return "Normal";
}

// ===============================
// RISK SCORE CALCULATION
// ===============================
function calculateRiskScore(age, bmi, bpStatus, smoker, exercise) {
  let score = 0;

  // Age factor
  if (age > 60) score += 20;
  else if (age > 40) score += 10;

  // BMI factor
  if (bmi >= 30) score += 20;
  else if (bmi >= 25) score += 10;

  // Blood pressure factor
  switch (bpStatus) {
    case "Elevated":
      score += 10;
      break;
    case "Stage 1 Hypertension":
      score += 20;
      break;
    case "Stage 2 Hypertension":
      score += 30;
      break;
    case "Hypertensive Crisis":
      score += 50;
      break;
  }

  // Smoking
  if (smoker) score += 20;

  // Exercise
  if (exercise === "Never") score += 20;
  else if (exercise === "Sometimes") score += 10;

  return score;
}

// ===============================
// RISK LEVEL
// ===============================
function getRiskLevel(score) {
  if (score <= 30) return "Low";
  if (score <= 60) return "Moderate";
  return "High";
}

// ===============================
// RECOMMENDATIONS ENGINE
// ===============================
function getRecommendations(bmiStatus, bpStatus, smoker) {
  const recommendations = [];

  if (bmiStatus === "Overweight" || bmiStatus === "Obese") {
    recommendations.push("Maintain a healthy weight through diet and exercise.");
  }

  if (bpStatus !== "Normal") {
    recommendations.push("Reduce salt intake.");
    recommendations.push("Monitor blood pressure regularly.");
  }

  if (smoker) {
    recommendations.push("Consider quitting smoking.");
  }

  recommendations.push("Exercise at least 30 minutes daily.");
  recommendations.push("Drink enough water.");
  recommendations.push("Get 7-9 hours of sleep every night.");

  return recommendations;
}

// ===============================
// MAIN AI ENGINE
// ===============================
function analyzeHealth(data) {
  validateInput(data);

  const {
    age,
    gender,
    weight,
    height,
    systolic,
    diastolic,
    smoker,
    exercise,
  } = data;

  const bmi = calculateBMI(weight, height);
  const bmiStatus = getBMIStatus(bmi);
  const bpStatus = getBloodPressureStatus(systolic, diastolic);

  const riskScore = calculateRiskScore(
    age,
    bmi,
    bpStatus,
    smoker,
    exercise
  );

  const riskLevel = getRiskLevel(riskScore);

  const recommendations = getRecommendations(
    bmiStatus,
    bpStatus,
    smoker
  );

  return {
    age,
    gender,
    bmi,
    bmiStatus,
    bpStatus,
    riskScore,
    riskLevel,
    recommendations,
    disclaimer:
      "This application is for educational purposes only and is not a substitute for professional medical advice.",
  };
}

module.exports = analyzeHealth;