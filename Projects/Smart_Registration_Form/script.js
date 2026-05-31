const inputs = document.querySelectorAll('input');
const messageArea = document.getElementById('messageArea');
const lastKeyPressed = document.getElementById('lastKey');
const charCount = document.getElementById('charCount');
const phoneInput = document.getElementById('phone');


inputs.forEach((input) => {
    // Focus event to show typing message
  input.addEventListener('focus', () => {
    messageArea.textContent = `Typing in ${input.name} field.`;
    messageArea.classList.add('show');
      messageArea.classList.add('info');
  });
    // Blur event to hide message
    input.addEventListener('blur', () => {
    messageArea.textContent = '';
    messageArea.classList.remove('show');
      messageArea.classList.remove('info');
  });
  
  //keydown event to show last key pressed
  input.addEventListener('keydown', (e) => {
    lastKeyPressed.textContent = `${e.key}`;
  });

  // Input event to update character count
  input.addEventListener('input', (e) => {
    charCount.textContent = `${e.target.value.length}`;
  });
    
});