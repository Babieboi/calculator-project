// Select the display elements
const calculationDisplay = document.getElementById('calculation-display');
const resultDisplay = document.getElementById('result-display');
const buttons = document.querySelectorAll('button');

let currentInput = "";

// Add click event listeners to all buttons
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.innerText;

    if (value === 'Clear') {
      clearAll();
    } else if (value === 'Del') {
      deleteLast();
    } else if (value === '=') {
      calculateResult();
    } else {
      appendToInput(value);
    }
  });
});

// Function to add numbers/operators to the string
function appendToInput(value) {
  // Prevent leading zeros or starting with an operator (optional logic)
  if (currentInput === "0" && !isNaN(value)) {
    currentInput = value;
  } else {
    currentInput += value;
  }
  updateDisplay();
}

// Function to clear everything
function clearAll() {
  currentInput = "";
  calculationDisplay.innerText = "0";
  resultDisplay.innerText = "0";
}

// Function to delete the last character
function deleteLast() {
  currentInput = currentInput.slice(0, -1);
  updateDisplay();
}

// Function to calculate the final result
function calculateResult() {
  try {
    // eval() takes the string and treats it as a math equation
    // We use a try/catch block in case the user enters something invalid like "5++5"
    const result = eval(currentInput);
    resultDisplay.innerText = result;
  } catch (error) {
    resultDisplay.innerText = "Error";
  }
}

// Helper function to keep the top display updated
function updateDisplay() {
  calculationDisplay.innerText = currentInput || "0";
}