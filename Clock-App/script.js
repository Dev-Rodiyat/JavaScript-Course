function updateClock() {
    const hourHand = document.getElementById("hour-hand");
    const minuteHand = document.getElementById("minute-hand");
    const secondHand = document.getElementById("second-hand");
    const timezoneElement = document.getElementById("timezone");

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            // Use the timezone API to fetch the user's timezone based on their coordinates
            fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`)
                .then(response => response.json())
                .then(data => {
                    const timezone = data.timezone; // Get the timezone from the response
                    timezoneElement.innerText = `Timezone: ${timezone}`;

                    // Update the clock every second
                    setInterval(() => {
                        const now = new Date();
                        const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
                        const localTime = new Date(utc + (3600000 * new Date().getTimezoneOffset())); // Adjust to the correct timezone

                        const hours = localTime.getHours() % 12; // Convert to 12-hour format
                        const minutes = localTime.getMinutes();
                        const seconds = localTime.getSeconds();

                        const hourDeg = ((hours + minutes / 60) * 30); // 360 degrees / 12 hours = 30 degrees per hour
                        const minuteDeg = ((minutes + seconds / 60) * 6); // 360 degrees / 60 minutes = 6 degrees per minute
                        const secondDeg = (seconds * 6); // 360 degrees / 60 seconds = 6 degrees per second

                        hourHand.style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
                        minuteHand.style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
                        secondHand.style.transform = `translateX(-50%) rotate(${secondDeg}deg)`;
                    }, 1000);
                })
                .catch(error => {
                    timezoneElement.innerText = "Could not fetch timezone.";
                    console.error('Error fetching timezone:', error);
                });
        }, (error) => {
            console.error('Error getting location:', error);
            timezoneElement.innerText = "Location access denied.";
        });
    } else {
        timezoneElement.innerText = "Geolocation is not supported by this browser.";
    }
}

// Start the clock
updateClock();
