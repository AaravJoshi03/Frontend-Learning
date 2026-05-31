const form = document.getElementById("registrationForm")
const nameInput = document.getElementById("name")
const emailInput = document.getElementById("email")
const passwordInput = document.getElementById("password")

form.addEventListener("submit", function (event) {
    event.preventDefault()
    let isValid = true;

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    nameInput.parentElement.classList.remove("error");
    nameInput.nextElementSibling.classList.remove("show");

    emailInput.parentElement.classList.remove("error");
    emailInput.nextElementSibling.classList.remove("show");

    passwordInput.parentElement.classList.remove("error");
    passwordInput.nextElementSibling.classList.remove("show");

    if (!nameValue) {
        nameInput.parentElement.classList.add("error")
        nameInput.nextElementSibling.classList.add("show")
        isValid = false;
    }
    if (!emailValue) {
        emailInput.parentElement.classList.add("error")
        emailInput.nextElementSibling.classList.add("show")
        isValid = false;
    }
    if (!passwordValue) {
        passwordInput.parentElement.classList.add("error")
        passwordInput.nextElementSibling.classList.add("show")
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully!")
        form.reset()
    }
})

