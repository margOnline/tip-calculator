const form = document.querySelector("form");
const billAmountInput = document.querySelector("#bill-amount");
const tipRadioButtons = document.querySelectorAll("input[type='radio']");
const customTipInput = document.querySelector("#custom");
const numOfPeopleInput = document.querySelector("#num-of-people");
const errorMessage = document.querySelector(".error-message");

const tipAmountOutput = document.querySelector("#tip-amount");
const totalAmountOutput = document.querySelector("#total-amount");
const resetBtn = document.querySelector(".reset-btn");

[billAmountInput, numOfPeopleInput].forEach((input) => {
  input.addEventListener("input", () => {
    const tipPercent = getTipPercent();
    if (tipPercent !== null) {
      handleCalculation(tipPercent);
    }
  });
});
Array.from(tipRadioButtons).forEach((button) => {
  button.addEventListener("click", () => {
    customTipInput.value = "";
    setSelectedTip(button);
    handleCalculation(parseFloat(button.value));
  });
});
customTipInput.addEventListener("input", (event) => {
  setSelectedTip(event.target);
  const tipPercent = parseFloat(customTipInput.value.trim());
  if (!isNaN(tipPercent) && tipPercent >= 0) {
    handleCalculation(tipPercent);
  }
});
form.addEventListener("reset", () => {
  resetCalculator();
});
resetBtn.addEventListener("click", resetCalculator);

// MAIN APP CALCULATION
function handleCalculation(tipPercent) {
  const bill = parseFloat(billAmountInput.value.trim());
  const people = parseInt(numOfPeopleInput.value.trim());

  if (isNaN(bill) || bill <= 0) return;
  if (isNaN(people) || people <= 0) {
    showErrorMessage("Number of people must be at least 1");
    return;
  }

  clearErrorMessage();
  const { tipAmount, total } = calculateBillAmounts(bill, tipPercent, people);
  updateResults(tipAmount, total);
}

// UTILITY FUNCTIONS
function calculateBillAmounts(bill, tipPercent, people) {
  const tipAmount = (bill * (tipPercent / 100)) / people;
  const total = bill / people + tipAmount;
  return { tipAmount, total };
}

function amountToCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount.toFixed(2));
}

function showErrorMessage(message) {
  errorMessage.style.display = "block";
  errorMessage.textContent = message;
  numOfPeopleInput.setAttribute("aria-hidden", "true");
}

function clearErrorMessage() {
  errorMessage.style.display = "none";
  numOfPeopleInput.setAttribute("aria-hidden", "false");
}

function updateResults(tipAmount, total) {
  tipAmountOutput.textContent = amountToCurrency(tipAmount);
  totalAmountOutput.textContent = amountToCurrency(total);

  if (tipAmount > 0 || total > 0) {
    resetBtn.disabled = false;
    resetBtn.setAttribute("aria-disabled", "false");
  }
}

// UI FUNCTIONS
function setSelectedTip(button) {
  const tipElements = [...Array.from(tipRadioButtons), customTipInput];
  tipElements.forEach((btn) => {
    btn.setAttribute("aria-checked", "false");
    btn.closest("div").classList.remove("active");
  });

  if (button) {
    button.setAttribute("aria-checked", "true");
    button.closest("div").classList.add("active");
  }
}

function getTipPercent() {
  const activeBtn = Array.from(tipRadioButtons).find(
    (btn) => btn.getAttribute("aria-checked") === "true"
  );
  if (activeBtn) return parseFloat(activeBtn.value);

  const customTip = parseFloat(customTipInput.value.trim());
  return !isNaN(customTip) && customTip >= 0 ? customTip : null;
}

function resetCalculator() {
  [billAmountInput, numOfPeopleInput, customTipInput].forEach((input) => {
    input.value = "";
  });
  setSelectedTip(null);
  clearErrorMessage();
  tipAmountOutput.textContent = "$0.00";
  totalAmountOutput.textContent = "$0.00";
  resetBtn.disabled = true;
  resetBtn.setAttribute("aria-disabled", "true");
}

resetCalculator();
