const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

const divide = function (a, b) {
  if (b === 0) return "Error";
  return a / b;
};

const operate = (op, number1, number2) => {
  if (op === "+") return add(number1, number2);
  if (op === "-") return subtract(number1, number2);
  if (op === "x") return multiply(number1, number2);
  if (op === "/") return divide(number1, number2);
  return null;
};

const bigDisplay = document.querySelector(".big-operation");
const smallDisplay = document.querySelector(".small-operation");
const btnNumbers = document.querySelectorAll(".numbers");
const operatorsBtn = document.querySelectorAll(".operators-btn");
const totalBtn = document.querySelector(".total-btn");
const pointBtn = document.querySelector(".point-btn");
const clearBtn = document.querySelector(".clear-btn");
const backBtn = document.querySelector(".back-btn");
const signBtn = document.querySelector(".sign-btn");
const percentBtn = document.querySelector(".percent-btn");

let firstNumber = [];
let secondNumber = [];
let operator = null;
let result = null;

for (const num of btnNumbers) {
  num.addEventListener("click", () => {
    if (result !== null) {
      cleanVariables();
      result = null;
      firstNumber.push(num.value);
      displayOperation();
      verifyLength(firstNumber);
      return;
    }
    if (operator !== null) {
      secondNumber.push(num.value);
      displayOperation();
      verifyLength(secondNumber);
      return;
    }
    firstNumber.push(num.value);
    displayOperation();
    verifyLength(firstNumber);
  });
}

for (const op of operatorsBtn) {
  op.addEventListener("click", () => {
    if (result !== null && typeof result === "number") {
      const carryOver = String(result).split("");
      cleanVariables();
      result = null;
      firstNumber = carryOver;
      operator = op.value;
      displayOperation();
      return;
    }
    if (operator !== null && secondNumber.length !== 0) {
      getResult();
      if (typeof result === "number") {
        const arrResult = String(result).split("");
        cleanVariables();
        result = null;
        firstNumber = arrResult;
        operator = op.value;
        displayOperation();
      }
      return;
    }
    if (firstNumber.length !== 0) {
      operator = op.value;
      displayOperation();
    }
  });
}

totalBtn.addEventListener("click", () => {
  if (operator !== null && secondNumber.length !== 0) {
    getResult();
  }
});

clearBtn.addEventListener("click", () => {
  cleanVariables();
  result = null;
  displayInitialStatus();
});

pointBtn.addEventListener("click", () => {
  if (result !== null) {
    cleanVariables();
    result = null;
    firstNumber.push("0", ".");
    displayOperation();
    return;
  }
  if (operator === null) {
    if (!firstNumber.includes(".")) {
      if (firstNumber.length === 0) firstNumber.push("0");
      firstNumber.push(".");
      displayOperation();
    }
    return;
  }
  if (!secondNumber.includes(".")) {
    if (secondNumber.length === 0) secondNumber.push("0");
    secondNumber.push(".");
    displayOperation();
  }
});

backBtn.addEventListener("click", () => {
  if (result !== null) {
    cleanVariables();
    result = null;
    displayInitialStatus();
    return;
  }
  if (operator === null && firstNumber.length !== 0) {
    firstNumber.pop();
    displayOperation();
    return;
  }
  if (operator !== null && secondNumber.length !== 0) {
    secondNumber.pop();
    displayOperation();
  }
});

if (signBtn) {
  signBtn.addEventListener("click", () => {
    const target = operator === null ? firstNumber : secondNumber;
    if (target.length === 0) return;
    if (target[0] === "-") {
      target.shift();
    } else {
      target.unshift("-");
    }
    displayOperation();
  });
}

if (percentBtn) {
  percentBtn.addEventListener("click", () => {
    const target = operator === null ? firstNumber : secondNumber;
    if (target.length === 0) return;
    const converted = String(Number(target.join("")) / 100);
    target.length = 0;
    target.push(...converted.split(""));
    displayOperation();
  });
}

function displayOperation() {
  if (operator === null) {
    const text = firstNumber.length ? firstNumber.join("") : "0";
    smallDisplay.textContent = text;
    bigDisplay.textContent = text;
    return;
  }
  if (secondNumber.length === 0) {
    smallDisplay.textContent = `${firstNumber.join("")} ${operator}`;
    bigDisplay.textContent = firstNumber.join("") || "0";
    return;
  }
  smallDisplay.textContent = `${firstNumber.join("")} ${operator} ${secondNumber.join("")}`;
  bigDisplay.textContent = secondNumber.join("");
}

function getResult() {
  const firstN = +firstNumber.join("");
  const secondN = +secondNumber.join("");
  const raw = operate(operator, firstN, secondN);

  if (raw === "Error" || Number.isNaN(raw)) {
    result = "Error";
    smallDisplay.textContent = "";
    bigDisplay.textContent = "Error";
    cleanVariables();
    return;
  }

  result = Number.isInteger(raw) ? raw : Math.round(raw * 100000) / 100000;
  smallDisplay.textContent = `${firstNumber.join("")} ${operator} ${secondNumber.join("")} =`;
  bigDisplay.textContent = String(result);
  verifyLength(String(result));
}

function cleanVariables() {
  firstNumber.length = 0;
  secondNumber.length = 0;
  operator = null;
}

function displayInitialStatus() {
  smallDisplay.textContent = 0;
  bigDisplay.textContent = 0;
}

function verifyLength(el) {
  if (el.length > 9) {
    smallDisplay.textContent = "";
    bigDisplay.textContent = "Too Long";
    cleanVariables();
    result = null;
  }
}

displayInitialStatus();