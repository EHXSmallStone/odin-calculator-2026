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
    if (operator === ' + ') return add(operandOne, operandTwo);
    if (operator === ' − ') return subtract(operandOne, operandTwo);
    if (operator === ' × ') return multiply(operandOne, operandTwo);
    if (operator === ' ÷ ') return divide(operandOne, operandTwo);
};

const keys = document.querySelectorAll('.key');
const display = document.querySelector('#display');

keys.forEach(key => key.addEventListener('click', calculator));

function calculator(e) {
    const key = e.target;
    const type = key.dataset.type;
    const value = key.dataset.value;

    if (type === 'allclear') return allClear();
    if (type === 'del') return deleteEntries();
    if (type === 'change-sign') return changeSign();

    if (type === 'operator' && !operandOne) {
        operandOne = '0';
        operator = value;
        display.textContent = operandOne + operator;
        return;
    };

    if (type === 'number' && !operator && !resultIsDisplayed) {
        if (value === '.' && !operandOne) {
            operandOne = '0.';
            display.textContent = operandOne;
            return;
        };
        if (value === '.' && operandOne.includes('.') && operandOne.at(-1) === '.') {
            operandOne = operandOne.slice(0, -1);
            display.textContent = operandOne;
            return;
        };
        if (value === '.' && operandOne.includes('.') && operandOne.at(-1) !== '.') return;
        operandOne += value;
        display.textContent = operandOne;
        return;
};

    if (type === 'operator' && operandOne && !operandTwo) {
        if (resultIsDisplayed) resultIsDisplayed = false;
        if (operandOne.at(-1) === '.') operandOne = operandOne.slice(0, -1);
        operator = value;
        display.textContent = operandOne + operator;
        return;
    };

    if (type === 'number' && operandOne && operator) {
        if (value === '.' && !operandTwo) {
            operandTwo = '0.';
            display.textContent = operandOne + operator + operandTwo;
            return;
        };
        if (value === '.' && operandTwo.includes('.') && operandTwo.at(-1) === '.') {
            operandTwo = operandTwo.slice(0, -1);
            display.textContent = operandOne + operator + operandTwo;
            return;
        };
        if (value === '.' && operandTwo.includes('.') && operandTwo.at(-1) !== '.') return;
        operandTwo += value;
        display.textContent = operandOne + operator + operandTwo;
        return;
    };

    if (type === 'operator' && operandOne && operator && operandTwo) {
        const allZeros = operandTwo.split('').filter(item => item === '0' || item === '.').length === operandTwo.length;
        if (allZeros && operator === ' ÷ ') return lockCalculator();
        let result = operate(+operandOne, operator, +operandTwo);
        operandOne = result.toString();
        operator = value;
        operandTwo = '';
        display.textContent = checkLength(operandOne) + operator;
        return;
    };

    if (type === 'equal' && operandOne && operator && operandTwo) {
        const allZeros = operandTwo.split('').filter(item => item === '0' || item === '.').length === operandTwo.length;
        if (allZeros && operator === ' ÷ ') return lockCalculator();
        let result = operate(+operandOne, operator, +operandTwo);
        operandOne = result.toString();
        operator = '';
        operandTwo = '';
        resultIsDisplayed = true;
        display.textContent = checkLength(operandOne);
        return;
    };

    if (type === 'number' && operandOne && resultIsDisplayed) {
        resultIsDisplayed = false;
        if (value === '.') {
            operandOne = '0.';
            display.textContent = operandOne;
            return;
        } else {
            operandOne = value;
            display.textContent = operandOne;
            return;
        };
    };
};

function checkLength(number) {
    let max;
    operator ? max = 8 : max = 9;
    if (number.length > max) {
        return number.slice(0, max);
    } else {
        return number;
    }
};

function lockCalculator() {
    operandTwo = '';
    display.style['font-size'] = '1.5rem';
    display.style['justify-content'] = 'center';
    display.textContent = "Hey, don't jerk me around, fella";
    keys.forEach(key => key.removeEventListener('click', calculator));
    setTimeout(() => {
        display.removeAttribute('style');
        display.textContent = operandOne + operator;
        keys.forEach(key => key.addEventListener('click', calculator));
    }, 2000);
};

function allClear() {
    operandOne = '';
    operator = '';
    operandTwo = '';
    resultIsDisplayed = false;
    display.textContent = '';
};

function deleteEntries() {
    if (!operandTwo && !operator && operandOne) {
        operandOne = operandOne.slice(0, -1);
        display.textContent = operandOne;
        return;
    };
        
    if (!operandTwo && operator && operandOne) {
        operator = '';
        display.textContent = operandOne;
        return;
    };

    if (operandTwo && operator && operandOne) {
        operandTwo = operandTwo.slice(0, -1);
        display.textContent = operandOne + operator + operandTwo;
        return;
    };
};

function changeSign() {
    if (resultIsDisplayed) {
        resultIsDisplayed = false;
        operandOne = '-';
        display.textContent = operandOne;
        return;
    };

    if (!operandTwo && !operator && !operandOne.includes('-')) {
        operandOne = '-' + operandOne;
        display.textContent = operandOne;
        return;
    };

    if (!operandTwo && !operator && operandOne.includes('-')) {
        operandOne = operandOne.slice(1);
        display.textContent = operandOne;
        return;
    };

    if (operator && !operandTwo.includes('-')) {
        operandTwo = '-' + operandTwo;
        display.textContent = operandOne + operator + operandTwo;
        return;
    };

    if (operator && operandTwo.includes('-')) {
        operandTwo = operandTwo.slice(1);
        display.textContent = operandOne + operator + operandTwo;
        return;
    };
};

const body = document.querySelector('body');
body.addEventListener('keydown', keyboardCalculator);
body.addEventListener('keyup', unpressedEffect);

function keyboardCalculator(e) {
    if (e.key === 'Backspace') {
        if (e.ctrlKey && e.shiftKey) {
            const key = document.querySelector(`.key[data-type="allclear"]`);
            key.classList.add('pressed-clear-key');
            key.click();
            return;
        } else {
            const key = document.querySelector(`.key[data-type="del"]`);
            key.classList.add('pressed-clear-key');
            key.click();
            return;
        };
    } else {
        const key = document.querySelector(`.key[data-key="${e.key}"]`);
        if (key) {
            key.classList.add('pressed-key');
            key.click();
            return;
        };
    };
};

function unpressedEffect(e) {
    if (e.key === 'Backspace') {
        if (e.ctrlKey && e.shiftKey) {
            const key = document.querySelector(`.key[data-type="allclear"]`);
            key.classList.remove('pressed-clear-key');
            return;
        } else {
            const key = document.querySelector(`.key[data-type="del"]`);
            key.classList.remove('pressed-clear-key');
            return;
        };
    } else {
        const key = document.querySelector(`.key[data-key="${e.key}"]`);
        if (key) key.classList.remove('pressed-key');
        return;
    };
};
