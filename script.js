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