const heightInput = document.getElementById('input1');
const widthInput = document.getElementById('input2');
const colourInput = document.getElementById('input3');
const contentInput = document.getElementById('input4');
const CreateDivBtn = document.getElementById('divbtn');
const outputSection = document.querySelector('.outputSection');

CreateDivBtn.addEventListener('click', () => {
    outputSection.innerHTML = ''; // Clear previous output

    // const height = heightInput.value;
    // const width = widthInput.value;
    // const colour = colourInput.value;
    // const content = contentInput.value;
    // const newDiv = document.createElement('div');

    const divSettings = {
        get height() {
            return heightInput.value;
        },
        get width() {
            return widthInput.value;
        },
        get colour() {
            return colourInput.value;
        },        
        get content() {
           return contentInput.value;
        }
    };
    const newDiv = document.createElement('div');
    newDiv.style.height = divSettings.height + '%';
    newDiv.style.width = divSettings.width + '%';
    newDiv.style.backgroundColor = divSettings.colour;
    newDiv.textContent = divSettings.content;

    outputSection.appendChild(newDiv);
});