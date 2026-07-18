const display = document.querySelector(".display");
const numbers = document.querySelectorAll(".number");
const operators = document.querySelectorAll(".operator");
const clearBtn = document.querySelector(".clear");
const deleteBtn = document.querySelector(".delete");
const equalsBtn = document.querySelector(".equals");
const achievements = [
    {
        id: "64",
        value: "64",
        title: "8-BIT MASTER",
        description: "Power of two discovered.",
        xp: 50
    },
    {
        id: "404",
        value: "404",
        title: "PAGE NOT FOUND",
        description: "Oops...",
        xp: 40
    },
    {
        id: "69",
        value: "69",
        title: "NICE",
        description: "Internet approved.",
        xp: 69
    },
    {
        id: "1337",
        value: "1337",
        title: "ELITE HACKER",
        description: "Leet detected.",
        xp: 100
    }
];
const resetBtn = document.querySelector("#reset-btn");
const resetModal = document.querySelector("#reset-modal");
const confirmReset = document.querySelector("#confirm-reset");
const cancelReset = document.querySelector("#cancel-reset");

let justCalculated = false;
let currentInput = "";
let unlockedAchievements = JSON.parse(localStorage.getItem("achievements")) || [];
let xp = Number(localStorage.getItem("xp")) || 0;

function updateDisplay() {
    display.value = currentInput || "0";
}

function saveXP() {
    localStorage.setItem("xp", xp);
}

function updateXP() {
    document.getElementById("xp").textContent = `XP : ${xp}`;
}

function updateXPBar() {
    const percent = xp % 100;
    document.getElementById("xp-fill").style.width = percent + "%";
}

function updateAchievementCount() {
    document.getElementById("achievement-count").textContent =
    `${unlockedAchievements.length}/${achievements.length} Achievements`;
}

function getLevel() {
    return Math.floor(xp/100) + 1;
}

function updateLevel() {
    document.getElementById("level").textContent = `LV ${getLevel()}`;
}

function checkAchievement() {
    const achievement = achievements.find(a => a.value === currentInput);
    if(!achievement) return;
    if(unlockedAchievements.includes(achievement.id))
        return;

    unlockedAchievements.push(achievement.id);
    xp += achievement.xp;
    saveXP();
    updateXP();
    updateLevel();
    updateXPBar();
    updateAchievementCount();
    localStorage.setItem("achievements", JSON.stringify(unlockedAchievements));
    showAchievement(achievement);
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

function showAchievement(achievement) {
    const popup = document.getElementById("achievement-popup");
    popup.innerHTML = `
        <h3>ACHIEVEMENT</h3>
        <p>${achievement.title}</p>
        <small>${achievement.description}</small>
        <br>
        <strong>+${achievement.xp} XP</strong>
    `;
    popup.classList.add("show");
    setTimeout(() => {
        popup.classList.remove("show");
    }, 3000);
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

resetBtn.addEventListener("click", () => {
    resetModal.classList.add("show");
});

cancelReset.addEventListener("click", () => {
    resetModal.classList.remove("show");
});

confirmReset.addEventListener("click", () => {
    localStorage.removeItem("xp");
    localStorage.removeItem("achievements");
    xp = 0;
    unlockedAchievements = [];
    
    resetModal.classList.remove("show");
});

document.getElementById("achievement-popup").classList.remove("show");

updateDisplay();
updateXP();
updateLevel();
updateAchievementCount();
updateXPBar();