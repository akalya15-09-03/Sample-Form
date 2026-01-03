document.querySelector('form').addEventListener('submit', function(event) {

    const name = document.getElementById('text').value;
    const email = document.querySelector('input[type="email"]').value;

    if (name === "") {
        alert("Please enter your Name.");
        event.preventDefault(); 
        return;
    }

    if (email === "") {
        alert("Please enter a valid Email.");
        event.preventDefault();
        return;
    }

    alert("Form submitted successfully for: " + name);
});