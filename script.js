function validateForm() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    if (username === "" || password === "") {
        message.innerHTML = "⚠️ Please fill in all fields.";
        message.style.color = "red";
        return false;
    } else if (username === "student" && password === "12345") {
        message.innerHTML = "✅ Login Successful!";
        message.style.color = "green";
        return false; // just demo
    } else {
        message.innerHTML = "❌ Invalid credentials!";
        message.style.color = "red";
        return false;
    }
}
