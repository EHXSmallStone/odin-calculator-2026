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
    if (operator === '-') return subtract(operandOne, operandTwo);
    if (operator === '*') return multiply(operandOne, operandTwo);
    if (operator === '/') return divide(operandOne, operandTwo);
};

const keys = document.querySelectorAll('.key');
const display = document.querySelector('#display');


keys.forEach(key => key.addEventListener('mousedown', e => {
    e.target.classList = "key pressed";
}));

keys.forEach(key => key.addEventListener('mouseup', e => {
    e.target.classList = "key";
}));

/*
keys.forEach(key => key.addEventListener('click', e => {
    if (operator === '' &&
        e.target.classList[1] === 'number') {
            operandOne += e.target.textContent;
            display.textContent = operandOne;
    };

    if (operandOne !== '' && operandTwo === '' &&
        e.target.classList[1] === 'operator' &&
        e.target.textContent !== '=') {
            operator = e.target.textContent;
            display.textContent = operandOne + operator;
    };

    if (operandOne &&
        operator &&
        e.target.classList[1] === 'number') {
            operandTwo += e.target.textContent;
            display.textContent = operandOne + operator + operandTwo;
    };

    if (operandOne &&
        operator &&
        operandTwo &&
        e.target.textContent === '=') {
            let result = operate(+operandOne, operator, +operandTwo);
            operandOne = result;
            operator = '';
            operandTwo = '';
            display.textContent = result;
    };


    if (operandOne &&
        operator &&
        operandTwo &&
        e.target.classList[1] === 'operator') {
            let result = operate(+operandOne, operator, +operandTwo);
            operandOne = result;
            operator = e.target.textContent;
            operandTwo = '';
            display.textContent = operandOne + operator;
        };
}));
*/