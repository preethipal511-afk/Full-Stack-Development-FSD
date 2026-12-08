

function validateLogin() {

    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;

    if (username.trim() === "student" && password === "12345") {

        document.getElementById("message").innerHTML = "Login Successful!";
        document.getElementById("message").style.color = "green";

    }
    else {

        document.getElementById("message").innerHTML = "Invalid Username or Password!";
        document.getElementById("message").style.color = "red";

    }

    return false;
}
