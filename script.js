
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}

function operate(operator, a, b) {
    if (operator === "+") {
        return add(a, b);
    } else if (operator === "-") {
        return subtract(a, b);
    } else if (operator === "*") {
        return multiply(a, b);
    } else if (operator === "/") {
        return divide(a, b);
    }
}

let firstNumber = null;
let secondNumber = null;
let operator = null;
let shouldResetDisplay = false;

const display = document.querySelector(".display");

const numberButtons = document.querySelectorAll(".buttons button");

numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (!/^\d$/.test(button.textContent) && button.textContent !== ".") {
            return;
        }

        if (button.textContent === ".") {
            if (shouldResetDisplay) {
                display.textContent = "0.";
                shouldResetDisplay = false;
            } else if (!display.textContent.includes(".")) {
                display.textContent += ".";
            }
            return;
        }

        if (shouldResetDisplay) {
            display.textContent = button.textContent;
            shouldResetDisplay = false;
        } else if (display.textContent === "0") {
            display.textContent = button.textContent;
        } else {
            display.textContent += button.textContent;
        }
    });
});

const buttons = document.querySelectorAll(".buttons button");

buttons.forEach(button => {
    if (["+", "-", "*", "/"].includes(button.textContent)) {
        button.addEventListener("click", () => {
            if (operator !== null && !shouldResetDisplay) {
                secondNumber = Number(display.textContent);

                if (operator === "/" && secondNumber === 0) {
                    display.textContent = "Nice try!";
                    firstNumber = null;
                    secondNumber = null;
                    operator = null;
                    shouldResetDisplay = true;
                    return;
                }

                firstNumber = operate(operator, firstNumber, secondNumber);
                firstNumber = Number(firstNumber.toFixed(5));
                display.textContent = firstNumber;
            } else {
                firstNumber = Number(display.textContent);
            }

            operator = button.textContent;
            shouldResetDisplay = true;
        });
    }
});

buttons.forEach(button => {
    if (button.textContent === "=") {
        button.addEventListener("click", () => {
            if (operator === null || shouldResetDisplay) {
                return;
            }

            secondNumber = Number(display.textContent);

            if (operator === "/" && secondNumber === 0) {
                display.textContent = "Nice try!";
                firstNumber = null;
                secondNumber = null;
                operator = null;
                shouldResetDisplay = true;
                return;
            }

            let result = operate(operator, firstNumber, secondNumber);

            result = Number(result.toFixed(5));

            display.textContent = result;

            firstNumber = result;
            operator = null;
            shouldResetDisplay = true;
        });
    }
});

const clearButton = document.querySelector(".clear");

clearButton.addEventListener("click", () => {
    display.textContent = "0";

    firstNumber = null;
    secondNumber = null;
    operator = null;
    shouldResetDisplay = false;
});
