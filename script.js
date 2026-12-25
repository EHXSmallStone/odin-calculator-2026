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
let resultIsDisplayed = false;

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
    const key = e.target;
    const type = key.dataset.type;
    const value = key.dataset.value;

    if (type === 'allclear') {
        operandOne = '';
        operator = '';
        operandTwo = '';
        resultIsDisplayed = false;
        display.textContent = '';
        return;
    }

    if (type === 'operator' && !operandOne) {
        console.log('1- operator asignado sin operandOne');
        operandOne = '0';
        operator = value;
        display.textContent = operandOne + operator;
        return;
    }

    if (type === 'number' && !operator && !resultIsDisplayed) {
        console.log('2- operandOne asignado');
        operandOne += value;
        display.textContent = operandOne;
        return;
    }

    if (type === 'operator' && operandOne && !operandTwo) {
        console.log('3- operador asignado');
        if (resultIsDisplayed) resultIsDisplayed = false;
        operator = value;
        display.textContent = operandOne + operator;
        return;
    }

    if (type === 'number' && operandOne && operator) {
        console.log('4- operandTwo asignado');
        operandTwo += value;
        display.textContent = operandOne + operator + operandTwo;
        return;
    }

    if (type === 'operator' && operandOne && operator && operandTwo) {
        console.log('5- operate() despues de usar un operator');
        let result = operate(+operandOne, operator, +operandTwo);
        operandOne = result.toString();
        operator = value;
        operandTwo = '';
        display.textContent = checkLength(operandOne) + operator;
        return;
    }

    if (type === 'equal' && operandOne && operator && operandTwo) {
        console.log('6- operate() despues de usar =');
        let result = operate(+operandOne, operator, +operandTwo);
        operandOne = result.toString();
        operator = '';
        operandTwo = '';
        resultIsDisplayed = true;
        display.textContent = checkLength(operandOne);
        return;
    }

    if (type === 'number' && operandOne && resultIsDisplayed) {
        console.log('7- se borra el resultado de la operacion');
        resultIsDisplayed = false;
        operandOne = value;
        display.textContent = operandOne;
        return;
    }
};

function checkLength(number) {
    let max;
    operator ? max = 9 : max = 10;
    if (number.length > max) {
        return number.slice(0, max);
    } else {
        return number;
    }
}