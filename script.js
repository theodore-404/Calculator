const display = document.querySelector(".display");
const numbers = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operator");
const clearBtn = document.querySelector(".clear");
const deleteBtn = document.querySelector(".delete");
const equalsBtn = document.querySelector(".equals");

let justCalculated = false;
let currentInput = "";

function updateDisplay() {
    display.value = currentInput || "0";
}

function checkAchievement() {
    switch(currentInput) {
        case "69": showAchievement("Nice.");
        break;
        case "404": showAchievement("Achievement: Page Not Found");
        break;
        case "1337": showAchievement("Achievement: Elite Hacker");
        break;
        case "64": showAchievement("Achievement: 8-bit Master");
        break;
    }
}

function appendNumber(number) {
    if (justCalculated) {
        currentInput = "";
        justCalculated = false;
        }
    currentInput += number;
    updateDisplay();
}

function appendOperator(operator) {
    if (currentInput === "")
        return;
    const lastChar = currentInput.slice(-1);
    if (["+", "-", "x", ":", "%"].includes(lastChar)) {
        return;
    }
    justCalculated = false;
    currentInput += operator;
    updateDisplay();
}

function clearDisplay() {
    currentInput = "";
    updateDisplay();
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    updateDisplay();
}

function calculate() {
    let expression = currentInput;
    expression = expression.replace(/x/g, "*");
    expression = expression.replace(/:/g, "/");
    expression = expression.replace(/(\d+(\.\d+)?)%/g, "($1/100)"
    );
    try {
        currentInput = Function("return " + expression)().toString();
        justCalculated = true;
        updateDisplay();
    } catch {
        currentInput = "";
        display.value = "ERROR";
        return;
    }
    updateDisplay();
    checkAchievement();
}

function showAchievement(title) {
    const achievement = document.getElementById("achievement");
    achievement.textContent = title;
    achievement.style.opacity = 1;
    setTimeout(() => {
        achievement.style.opacity = 0;
    }, 2500);
}

numbers.forEach((button) => {
    button.addEventListener("click", () => {
        appendNumber(button.textContent);
    });
});

operators.forEach((button) => {
    button.addEventListener("click", () => {
        appendOperator(button.textContent);
    });
});

clearBtn.addEventListener("click", clearDisplay);

deleteBtn.addEventListener("click", deleteLast);

equalsBtn.addEventListener("click", calculate);

document.addEventListener("keydown", (event) => {
    const key = event.key;
    if (!isNaN(key) || key === ".") {
        appendNumber(key);
    }
    else if (["+", "-", "*", "/"].includes(key)) {
        const operator =
        key === "*" ? "x" :
        key === "/" ? ":" :
        key;
        appendOperator(operator);
    }
    else if (key === "Enter") {
        event.preventDefault();
        calculate();
    }
    else if (key === "Backspace") {
        deleteLast();
    }
    else if (key === "Escape") {
        clearDisplay();
    }
});