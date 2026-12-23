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

keys.forEach(key => key.addEventListener('mousedown', event => {
    if (operator === '' &&
        event.target.classList[1] === 'number') {
            operandOne += event.target.textContent;
            display.textContent = operandOne;
    };

    if (operandOne !== '' && operandTwo === '' &&
        event.target.classList[1] === 'operator' &&
        event.target.textContent !== '=') {
            operator = event.target.textContent;
            display.textContent = operandOne + operator;
    };

    if (operandOne &&
        operator &&
        event.target.classList[1] === 'number') {
            operandTwo += event.target.textContent;
            display.textContent = operandOne + operator + operandTwo;
    };

    if (operandOne &&
        operator &&
        operandTwo &&
        event.target.textContent === '=') {
            let result = operate(+operandOne, operator, +operandTwo);
            operandOne = result;
            operator = '';
            operandTwo = '';
            display.textContent = result;
    };


    if (operandOne &&
        operator &&
        operandTwo &&
        event.target.classList[1] === 'operator') {
            let result = operate(+operandOne, operator, +operandTwo);
            operandOne = result;
            operator = event.target.textContent;
            operandTwo = '';
            display.textContent = operandOne + operator;
        };

    event.target.style.border = 'none';
    event.target.style.boxShadow = 'none';

}));

keys.forEach(key => key.addEventListener('mouseup', event => {
    event.target.style.border = '1px solid black';
    event.target.style.boxShadow = '0px 2px 1px -1px #919191';
}));

const display = document.querySelector('#display');