document.getElementById("loginForm").addEventListener("submit", async function(e) {

e.preventDefault();

const data = {
    username: document.getElementById("username").value,
    password: document.getElementById("password").value
};

try {

const res = await fetch("http://localhost:8080/auth/login", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
});

if (!res.ok) {

document.getElementById("response").innerText =
"Invalid username or password!";
return;

}

const result = await res.json();

/* save token */
localStorage.setItem("token", result.accessToken);

/* save username (optional) */
localStorage.setItem("username", data.username);

/* redirect to main page */
window.location.href = "mainpage.html";

}

catch(err){

document.getElementById("response").innerText =
"Server error!";

}

});