let isOn = false;
let memory = 0;
let expression = "";

const display = document.getElementById("display");

function updateDisplay(value) {
    display.textContent = value;
}

function powerOn() {
    isOn = true;
    expression = "";
    updateDisplay("0");
}

function powerOff() {
    isOn = false;
    expression = "";
    updateDisplay("");
}

function append(value) {
    if (!isOn) return;
    expression += value;
    updateDisplay(expression);
}

function clearEntry() {
    if (!isOn) return;
    expression = "";
    updateDisplay("0");
}

function calculate() {
    if (!isOn) return;

    try {
        expression = eval(expression).toString();
        updateDisplay(expression);
    } catch {
        updateDisplay("Error");
        expression = "";
    }
}

function memoryAdd() {
    if (!isOn) return;
    memory += Number(expression || 0);
}

function memoryClear() {
    memory = 0;
}

function memoryRecall() {
    if (!isOn) return;
    expression = memory.toString();
    updateDisplay(expression);
}