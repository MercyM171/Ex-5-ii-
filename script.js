function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);

  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    document.getElementById("bmiValue").textContent = "--";
    document.getElementById("bmiStatus").textContent = "Please enter valid values!";
    return;
  }

  const heightMeters = height / 100;
  const bmi = (weight / (heightMeters ** 2)).toFixed(1);

  let status = "";
  if (bmi < 18) status = "Underweight 😟";
  else if (bmi >= 18 && bmi < 25) status = "Normal 😊";
  else if (bmi >= 25 && bmi < 30) status = "Overweight 😐";
  else status = "Obese 😔";

  document.getElementById("bmiValue").textContent = bmi;
  document.getElementById("bmiStatus").textContent = status;
}
