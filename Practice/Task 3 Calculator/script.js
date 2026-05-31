const expressionInput = document.getElementById('expression');
const resultInput = document.getElementById('result');

const addBtn = document.getElementById('add');
const subtractBtn = document.getElementById('subtract');
const multiplyBtn = document.getElementById('multiply');
const divideBtn = document.getElementById('divide');
const moduloBtn = document.getElementById('modulo');
const equalsBtn = document.getElementById('equals');
const clearBtn = document.getElementById('clear');

// Append operators to expression input
addBtn.addEventListener('click', () => {
    expressionInput.value += '+';
});

subtractBtn.addEventListener('click', () => {
    expressionInput.value += '-';
});

multiplyBtn.addEventListener('click', () => {
    expressionInput.value += '*';
});

divideBtn.addEventListener('click', () => {
    expressionInput.value += '/';
});

moduloBtn.addEventListener('click', () => {
    expressionInput.value += '%';
});

// Evaluate the expression
equalsBtn.addEventListener('click', () => {
    try {
        const expression = expressionInput.value;
        if (!expression.trim()) {
            resultInput.value = '0';
            return;
        }
        const result = eval(expression);
        resultInput.value = result;
    } catch (error) {
        resultInput.value = 'Error: Invalid expression';
    }
});

// Clear everything
clearBtn.addEventListener('click', () => {
    expressionInput.value = '';
    resultInput.value = '0';
});

expressionInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        equalsBtn.click();
    }
});
