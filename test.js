const analyzeHealth = require("./healthAnalyzer");

const patient = {
  age: 21,
  gender: "Male",
  weight: 69,
  height: 1.75,
  systolic: 123,
  diastolic: 66,
  smoker: true,
  exercise: "Yes",
};

const result = analyzeHealth(patient);

console.log(result);