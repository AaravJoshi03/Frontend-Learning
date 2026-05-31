const button = document.querySelectorAll('.buttonSection button');
const paraSection = document.querySelector('.paragraphSection');

const messages = {
    Happy: "happy text...",
    Sad: "sad text...",
    Neutral: "neutral text..."
}


for (const btn of button) {
    btn.addEventListener('click', (e) => {
        abcd(e.target);
    });
}

function abcd(btn){
         paraSection.innerHTML = `<p>${messages[btn.innerText]}</p>`;
}