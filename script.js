let timer;
let remainingTime = 0;
let isRunning = false;

const timeInput = document.getElementById("timeInput");
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const alarmSound = document.getElementById("alarmSound");

function updateDisplay() {
    display.textContent = remainingTime;
}

function startTimer() {
    if (isRunning) return; // уже идёт
    if (remainingTime === 0) {
        remainingTime = parseInt(timeInput.value);
        if (isNaN(remainingTime) || remainingTime <= 0) {
            alert("Введите корректное количество секунд!");
            return;
        }
    }
    isRunning = true;
    timer = setInterval(() => {
        remainingTime--;
        updateDisplay();
        if (remainingTime <= 0) {
            clearInterval(timer);
            isRunning = false;
            display.textContent = "Время вышло!";
            alarmSound.play();
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
}

function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    remainingTime = parseInt(timeInput.value) || 0;
    updateDisplay();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);