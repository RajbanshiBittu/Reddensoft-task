const form = document.getElementById("signup")
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const phone = document.getElementById("phone").value.trim();


    //for name
    if (username === "") {
        alert("Username is required!");
        return;
    }

    // for email
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Please enter a valid email address!");
        return;
    }

    //for phone
    const phonePattern = /^\d{10}$/;
    if (!phone.match(phonePattern)) {
        alert("Please enter a valid 10-digit phone number!");
        return;
    }

    // for password
    if (password.length < 6) {
        alert("Password must be at least 6 characters long!");
        return;
    }

    alert("Signup successful!");

    form.reset(); 
});