
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

if(loginForm){
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;
    const message = document.getElementById("errorMessage");

    try {
        const response = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message;
            message.className = "alert-message show";
            return;
        }

        // Save authentication details
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        message.textContent = data.message;
        message.className = "success-message show";

        // Redirect to dashboard
        window.location.href = "../Dashboard/dashboard.html";

    } catch (error) {
        console.error("Login error:", error);

        message.textContent = "Cannot connect to the server";
        message.className = "alert-message show";
    }
});
}
if(signupForm){


//signup

signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("signup-name").value.trim();
    const email = document.getElementById("signup-email").value.trim();
    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    const message = document.getElementById("errorMessage");

    // Check password confirmation
    if (password !== confirmPassword) {
        message.textContent = "Password Confirmation Incorrect";
        message.className = "alert-message show";
        return;
    }

    message.classList.remove("show");

    try {
        const response = await fetch("http://localhost:5000/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            message.textContent = data.message;
            message.className = "alert-message show";
            return;
        }

        // save authentication details
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        message.textContent = data.message;
        message.className = "success-message show";

        // redirect to dashboard
        window.location.href = "../index.html";

    } catch (error) {
        console.error("Signup error:", error);

        message.textContent = "Cannot connect to the server";
        message.className = "alert-message show";
    }
});


///login switch

function showSignup() {
    document.getElementById("login").classList.add("hidden");
    document.getElementById("signup").classList.remove("hidden");
}

function showLogin() {
    document.getElementById("signup").classList.add("hidden");
    document.getElementById("login").classList.remove("hidden");
}
}