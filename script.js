
// Get the reservation form
const bookingForm = document.getElementById("bookingForm");

// Handle form submission
bookingForm.addEventListener("submit", function(event) {

    // Prevent page reload
    event.preventDefault();

    // Get user details
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const date = document.getElementById("date").value;
    const guests = document.getElementById("guests").value;

    // Display confirmation message
    const message = document.getElementById("message");

    message.textContent =
        "Thank you " + name +
        "! Your table reservation request for " +
        guests + " guest(s) on " + date +
        " has been received.";

    // Clear form fields
    bookingForm.reset();

    console.log("Reservation request received");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Date:", date);
    console.log("Guests:", guests);

});
