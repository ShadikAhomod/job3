function updateDateTime() {
    const now = new Date();

    // Get and format the current date
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = now.toLocaleDateString(undefined, dateOptions);
    document.getElementById('currentDate').textContent = formattedDate;

    // Get and format the current time
    const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
    const formattedTime = now.toLocaleTimeString(undefined, timeOptions);
    document.getElementById('currentTime').textContent = formattedTime;
}

// Call the function immediately to display the initial date and time
updateDateTime();

// Update the date and time every second
setInterval(updateDateTime, 1000);