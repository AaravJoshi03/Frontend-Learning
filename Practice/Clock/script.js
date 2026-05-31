const timeDisplay = document.getElementById("time-tag");
const dateDisplay = document.getElementById("date-tag");

function updateClock() {
    const currentDate = new Date();

    const currentHour = currentDate.getHours();
    let formattedHour;

    if (currentHour < 10) {
        formattedHour = `0${currentHour}`;
    } else {
        formattedHour = currentHour;
    }

    const currentMinutes = currentDate.getMinutes();
    let formattedMinutes;
    
    if (currentMinutes < 10) {
        formattedMinutes =
            `0${currentMinutes}`;
    } else {
        formattedMinutes = currentMinutes;
    }

    const currentSeconds = currentDate.getSeconds();
    let formattedSeconds;

    if (currentSeconds < 10) {
        formattedSeconds =
            `0${currentSeconds}`;
    } else {
        formattedSeconds = currentSeconds;
    }
    
    timeDisplay.textContent = `${formattedHour}:${formattedMinutes}:${formattedSeconds}`;


    // Get the current date components
    const currentDay = currentDate.getDate();
    const currentMonth = currentDate.getMonth() + 1; // Months are zero-indexed, so we add 1
    let formattedMonth;

    if (currentMonth < 10) {
        formattedMonth = `0${currentMonth}`;
    } else {
        formattedMonth = currentMonth;
    }

    const currentYear = currentDate.getFullYear();

    dateDisplay.textContent = `${currentDay}/${formattedMonth}/${currentYear}`;

}
updateClock();
setInterval(updateClock, 1000);