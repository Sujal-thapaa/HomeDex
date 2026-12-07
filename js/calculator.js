// Rent affordability calculator
const form = document.getElementById("calcForm");
const resultText = document.getElementById("resultText");
const startText = resultText.innerHTML;

// Work out the rent budget when Calculate is clicked
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const salary = parseFloat(document.getElementById("income").value);
  const utilities = parseFloat(document.getElementById("utilities").value);
  const budget = parseFloat(document.getElementById("budget").value);

  // Check the inputs and show an error if something is wrong
  document.getElementById("incomeError").textContent = "";
  document.getElementById("utilitiesError").textContent = "";
  document.getElementById("budgetError").textContent = "";
  if (isNaN(salary) || salary <= 0) {
    document.getElementById("incomeError").textContent = "Please enter a monthly salary greater than 0.";
    return;
  }
  if (isNaN(utilities) || utilities < 0) {
    document.getElementById("utilitiesError").textContent = "Please enter 0 or more for utilities.";
    return;
  }
  if (isNaN(budget) || budget <= 0) {
    document.getElementById("budgetError").textContent = "Please enter your housing budget.";
    return;
  }

  // 30% of salary should cover rent and utilities
  const housingLimit = Math.round(salary * 0.3);
  const maxRent = Math.max(housingLimit - utilities, 0);
  const percent = Math.round((budget / salary) * 100);

  let status = "Affordable";
  let statusClass = "good";
  if (percent > 50) {
    status = "Severely cost burdened";
    statusClass = "bad";
  } else if (percent > 30) {
    status = "Cost burdened";
    statusClass = "warn";
  }

  resultText.innerHTML =
    "<p><strong>Monthly salary:</strong> $" + salary + "</p>" +
    "<p><strong>Recommended housing limit (30%):</strong> $" + housingLimit + "</p>" +
    "<p><strong>Recommended max rent:</strong> $" + maxRent + " per month (after $" + utilities + " utilities)</p>" +
    "<p><strong>Your housing budget:</strong> $" + budget + " (" + percent + "% of salary)</p>" +
    "<p><strong>Result:</strong> <span class='" + statusClass + "'>" + status + "</span></p>";
});

// Clear button puts the starting text back
form.addEventListener("reset", function () {
  resultText.innerHTML = startText;
  document.getElementById("incomeError").textContent = "";
  document.getElementById("utilitiesError").textContent = "";
  document.getElementById("budgetError").textContent = "";
});
