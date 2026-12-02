# Ex.No:06 JavaScript Calculator
## Date:02/12/2026
## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM



### `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>JavaScript Calculator</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="calculator">
    <h1>Calculator</h1>

    <div class="display" aria-live="polite">
      <div id="expression">0</div>
      <div id="result">0</div>
    </div>

    <div class="buttons">
      <button class="utility" data-action="clear">C</button>
      <button class="utility" data-action="delete">DEL</button>
      <button class="operator" data-value="/">÷</button>
      <button class="operator" data-value="*">×</button>

      <button data-value="7">7</button>
      <button data-value="8">8</button>
      <button data-value="9">9</button>
      <button class="operator" data-value="-">−</button>

      <button data-value="4">4</button>
      <button data-value="5">5</button>
      <button data-value="6">6</button>
      <button class="operator" data-value="+">+</button>

      <button data-value="1">1</button>
      <button data-value="2">2</button>
      <button data-value="3">3</button>
      <button class="equals" data-action="equals">=</button>

      <button class="zero" data-value="0">0</button>
      <button data-value=".">.</button>
    </div>

    <p class="hint">Keyboard: Enter = calculate, Backspace = delete, Esc = clear</p>
  </main>
</body>
</html>
```

### `style.css`

```css
* {
  box-sizing: border-box;
}

body {
  min-height: 100vh;
  margin: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  background: linear-gradient(135deg, #11152a, #282342);
  color: #f7f5f2;
  font-family: Arial, sans-serif;
}

.calculator {
  width: min(100%, 360px);
  padding: 24px;
  border: 1px solid #ffffff22;
  border-radius: 22px;
  background: #20243a;
  box-shadow: 0 20px 55px #0006;
}

h1 {
  margin: 0 0 18px;
  font-size: 20px;
  text-align: center;
}

.display {
  min-height: 112px;
  margin-bottom: 18px;
  padding: 18px 12px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-end;
  overflow: hidden;
  border-radius: 14px;
  background: #171a2d;
  text-align: right;
}

#expression {
  width: 100%;
  min-height: 24px;
  overflow: hidden;
  color: #a8adbf;
  font-size: 16px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

#result {
  width: 100%;
  overflow: hidden;
  color: #ffffff;
  font-size: 36px;
  font-weight: bold;
  text-overflow: ellipsis;
  white-space: nowrap;
}

#result.error {
  color: #ff907d;
  font-size: 20px;
}

.buttons {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

button {
  min-height: 58px;
  border: 0;
  border-radius: 12px;
  background: #353a54;
  color: white;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.15s, transform 0.1s;
}

button:hover {
  background: #464c68;
}

button:active {
  transform: scale(0.96);
}

button:focus-visible {
  outline: 2px solid #a7e6d0;
  outline-offset: 2px;
}

button.utility {
  background: #29434a;
  color: #a7e6d0;
  font-size: 15px;
}

button.operator {
  background: #49374b;
  color: #ff907d;
}

button.equals {
  grid-column: 4;
  grid-row: 4 / span 2;
  background: #ff907d;
  color: #20243a;
  font-size: 26px;
}

button.equals:hover {
  background: #ffa895;
}

button.zero {
  grid-column: span 2;
}

.hint {
  margin: 16px 0 0;
  color: #a8adbf;
  font-size: 11px;
  line-height: 1.5;
  text-align: center;
}

@media (max-width: 380px) {
  .calculator {
    padding: 16px;
  }

  .buttons {
    gap: 7px;
  }

  button {
    min-height: 52px;
  }
}
```

### `script.js`

```javascript
"use strict";

const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");
const buttons = document.querySelector(".buttons");

let expression = "";
let justCalculated = false;

const operators = ["+", "-", "*", "/"];

function showExpression(value) {
  return value
    .replaceAll("*", "×")
    .replaceAll("/", "÷")
    .replaceAll("-", "−");
}

function formatNumber(number) {
  if (!Number.isFinite(number)) {
    throw new Error("Invalid result");
  }

  // Round off tiny floating-point tails such as 0.30000000004.
  const rounded = Number(number.toPrecision(12));
  return String(rounded);
}

function tokenize(input) {
  const tokens = [];
  let index = 0;

  while (index < input.length) {
    const remaining = input.slice(index);
    const number = remaining.match(/^(?:\d+\.?\d*|\.\d+)/);

    if (number) {
      tokens.push(Number(number[0]));
      index += number[0].length;
      continue;
    }

    const character = input[index];

    if (operators.includes(character)) {
      tokens.push(character);
      index++;
      continue;
    }

    throw new Error("Invalid input");
  }

  return tokens;
}

// Calculate without using eval().
function calculate(input) {
  const tokens = tokenize(input);
  let position = 0;

  function parseNumber() {
    const token = tokens[position++];

    if (token === "+") {
      return parseNumber();
    }

    if (token === "-") {
      return -parseNumber();
    }

    if (typeof token !== "number") {
      throw new Error("Invalid operation");
    }

    return token;
  }

  function parseMultiplicationAndDivision() {
    let value = parseNumber();

    while (tokens[position] === "*" || tokens[position] === "/") {
      const operator = tokens[position++];
      const nextNumber = parseNumber();

      if (operator === "/" && nextNumber === 0) {
        throw new Error("Cannot divide by zero");
      }

      value = operator === "*"
        ? value * nextNumber
        : value / nextNumber;
    }

    return value;
  }

  function parseAdditionAndSubtraction() {
    let value = parseMultiplicationAndDivision();

    while (tokens[position] === "+" || tokens[position] === "-") {
      const operator = tokens[position++];
      const nextNumber = parseMultiplicationAndDivision();

      value = operator === "+"
        ? value + nextNumber
        : value - nextNumber;
    }

    return value;
  }

  const answer = parseAdditionAndSubtraction();

  if (position !== tokens.length || !Number.isFinite(answer)) {
    throw new Error("Invalid operation");
  }

  return answer;
}

function render() {
  expressionDisplay.textContent = expression
    ? showExpression(expression)
    : "0";

  resultDisplay.classList.remove("error");

  if (!expression) {
    resultDisplay.textContent = "0";
    return;
  }

  // Show the current expression until it can be calculated.
  if (/[+\-*/.]$/.test(expression)) {
    resultDisplay.textContent = showExpression(expression);
    return;
  }

  try {
    resultDisplay.textContent = formatNumber(calculate(expression));
  } catch {
    resultDisplay.textContent = "—";
  }
}

function addToExpression(value) {
  if (justCalculated) {
    if (operators.includes(value)) {
      expression = resultDisplay.textContent;
    } else {
      expression = "";
    }
    justCalculated = false;
  }

  if (/^\d$/.test(value)) {
    expression += value;
  } else if (value === ".") {
    const currentNumber = expression.split(/[+\-*/]/).pop();

    if (currentNumber.includes(".")) {
      return;
    }

    expression += currentNumber ? "." : "0.";
  } else if (operators.includes(value)) {
    if (!expression && value !== "-") {
      return;
    }

    if (operators.includes(expression.slice(-1))) {
      expression = expression.slice(0, -1) + value;
    } else {
      expression += value;
    }
  }

  render();
}

function clearCalculator() {
  expression = "";
  justCalculated = false;
  render();
}

function deleteLastCharacter() {
  expression = expression.slice(0, -1);
  justCalculated = false;
  render();
}

function showResult() {
  if (!expression || /[+\-*/.]$/.test(expression)) {
    return;
  }

  try {
    const answer = calculate(expression);
    resultDisplay.textContent = formatNumber(answer);
    expressionDisplay.textContent = showExpression(expression) + " =";
    expression = String(answer);
    justCalculated = true;
  } catch (error) {
    resultDisplay.textContent = error.message === "Cannot divide by zero"
      ? "Cannot divide by zero"
      : "Invalid operation";
    resultDisplay.classList.add("error");
  }
}

buttons.addEventListener("click", (event) => {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  if (button.dataset.action === "clear") {
    clearCalculator();
  } else if (button.dataset.action === "delete") {
    deleteLastCharacter();
  } else if (button.dataset.action === "equals") {
    showResult();
  } else if (button.dataset.value) {
    addToExpression(button.dataset.value);
  }
});

document.addEventListener("keydown", (event) => {
  if (/^\d$/.test(event.key) || event.key === ".") {
    addToExpression(event.key);
  } else if (operators.includes(event.key)) {
    addToExpression(event.key);
  } else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    showResult();
  } else if (event.key === "Backspace") {
    deleteLastCharacter();
  } else if (event.key === "Escape") {
    clearCalculator();
  }
});

render();
```

## OUTPUT
<img width="707" height="672" alt="Screenshot 2026-12-02 200621" src="https://github.com/user-attachments/assets/61ce51fd-e54a-4697-b9e9-4aea96a6981d" />



## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.

## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.
