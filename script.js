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
let result;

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

    if (type === 'number') {
        operandOne += value;
        display.textContent = operandOne;
    }
};

function oldCcalculator(e) {
    let key = e.target;

    if (key.id === 'allclear') {
        allClear();
        return;
    }

    /*
    // SI se ingresa un operador sin haber un valor asignado al operando 1
    if (key.classList.contains('operator') && !operandOne) {
        operandOne = 0;
        operator = key.dataset.value;
        display.textContent = operandOne + operator;
    }
    */



    // SI se ingreso un numero y no hay operador asignado
        // se suma el valor numerico ingresado a operandOne
    if (key.classList.contains('number') && !operator) {
        operandOne += key.dataset.value;
        display.textContent = operandOne;
    }

    // SI se ingreso un operador habiendo un valor asignado a operando1 pero no a operando2
        // se asigna el operador ingresado a la variable operator
    if (key.classList.contains('operator') && operandOne && !operandTwo) {
        operator = key.dataset.value;
        display.textContent = checkLength(operandOne) + operator;
    }

    // SI se ingresa un numero habiendo valores asignados a operando1 y operador
        // los valores ingresados se agregan al operando2
    if (key.classList.contains('number') && operandOne && operator) {
        operandTwo += key.dataset.value;
        display.textContent = operandOne + operator + operandTwo;
    }

    // SI se presiona el boton = habiendo valores asignados al operando1, al operador y al operando2
        // se ejecuta operate() y se limpian todas las variables
    if (key.id === 'equal' && operandOne && operator && operandTwo) {
        result = operate(+operandOne, operator, +operandTwo);
        operandOne = '';
        operator = '';
        operandTwo = '';
        display.textContent = checkLength(result);
    }

    // SI se presiona un operador habiendo valores asignados a operandOne, operator y operandTwo
        // se ejecuta operate() y se asigna el resultado al operandOne
        // se asigna el operador presionado
        // queda a la espera de asignar valores a operandTwo
    if (key.classList.contains('operator') && operandOne && operator && operandTwo) {
        result = operate(+operandOne, operator, +operandTwo);
        operandOne = result;
        operator = key.dataset.value;
        operandTwo = '';
        display.textContent = checkLength(result) + operator;
    }



    // podria ser: si pulsamos un operador habiendo ya un resultado de operacion anterior
    if (key.classList.contains('operator') && result) {
        operandOne = result;
        operator = key.dataset.value;
        display.textContent = operandOne + operator;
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