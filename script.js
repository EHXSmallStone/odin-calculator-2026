function add(a, b) {
    return a + b;
};

function subtract(a, b) {
    return a - b;
};

function multiply(a, b) {
    return a * b;
};

function divide(a, b) {
    return a / b;
};

let operandOne = '';
let operator = '';
let operandTwo = '';

function operate(operandOne, operator, operandTwo) {
    if (operator === '+') return add(operandOne, operandTwo);
    if (operator === '−') return subtract(operandOne, operandTwo);
    if (operator === '×') return multiply(operandOne, operandTwo);
    if (operator === '÷') return divide(operandOne, operandTwo);
};

const keys = document.querySelectorAll('.key');
const display = document.querySelector('#display');

keys.forEach(key => key.addEventListener('click', calculator));

function calculator(e) {
    let key = e.target;

    if (key.id === 'allclear') {
        allClear();
        return;
    }

    if (!operator && key.classList.contains('number')) {
        operandOne += key.dataset.value;
        display.textContent = operandOne;
    }

    if (operandOne && !operandTwo && key.classList.contains('operator')) {
        operator = key.dataset.value;
        display.textContent = checkLength(operandOne) + operator;
    }

    if (operandOne && operator && key.classList.contains('number')) {
        operandTwo += key.dataset.value;
        display.textContent = operandOne + operator + operandTwo;
    }

    if (operandOne && operator && operandTwo && key.id === 'equal') {
        let result = operate(+operandOne, operator, +operandTwo);
        operandOne = result;
        operator = '';
        operandTwo = '';
        display.textContent = checkLength(operandOne);
    }

    if (operandOne && operator && operandTwo && key.classList.contains('operator')) {
        let result = operate(+operandOne, operator, +operandTwo);
        operandOne = result;
        operator = key.dataset.value;
        operandTwo = '';
        display.textContent = checkLength(operandOne) + operator;
    }
};

function checkLength(number) {
    number = number.toString();
    let max;
    operator ? max = 9 : max = 10;
    if (number.length > max) {
        return number.slice(0, max);
    } else {
        return number;
    }
}

function allClear() {
    operandOne = '';
    operator = '';
    operandTwo = '';
    display.textContent = '';
}