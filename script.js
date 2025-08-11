// Set the event date (October 30, 2024)
const eventDate = new Date("October 30, 2024 00:00:00").getTime();

// Function to update the countdown every second
const countdownFunction = setInterval(function () {
    // Get the current time
    const now = new Date().getTime();

    // Calculate the distance between the current time and the event date
    const distance = eventDate - now;

    // Calculate the number of days, hours, minutes, and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Display the result in the elements with the corresponding IDs
    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

    // When the countdown reaches zero, stop the countdown and display a message
    if (distance < 0) {
        clearInterval(countdownFunction);
        document.getElementById("countdown").innerHTML = "Event Started!";
    }
}, 1000); // Update every second (1000ms)

