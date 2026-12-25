document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       USERNAME SUGGESTIONS
    ========================== */
    const usernameInput = document.getElementById("username");
    const suggestionBox = document.getElementById("suggestions");

    usernameInput.addEventListener("input", function () {

        let value = usernameInput.value.trim();
        suggestionBox.innerHTML = "";

        if (value.length < 3) {
            suggestionBox.style.display = "none";
            return;
        }

        let suggestions = [
            value + "_90",
            value + "_345",
            value + Math.floor(Math.random() * 1000)
        ];

        suggestions.forEach(function (name) {
            let div = document.createElement("div");
            div.textContent = name;

            div.addEventListener("click", function () {
                usernameInput.value = name;
                suggestionBox.style.display = "none";
            });

            suggestionBox.appendChild(div);
        });

        suggestionBox.style.display = "block";
    });



    /* =========================
       CALENDAR WITH YEAR DROPDOWN
    ========================== */
    const dobInput = document.getElementById("dob");
    const calendar = document.getElementById("calendar");
    let currentDate = new Date();

    dobInput.addEventListener("click", function () {
        calendar.style.display = "block";
        renderCalendar();
    });

    function renderCalendar() {

        calendar.innerHTML = "";

        const month = currentDate.getMonth();
        const year = currentDate.getFullYear();

        /* HEADER */
        const header = document.createElement("div");
        header.classList.add("calendar-header");

        const prev = document.createElement("button");
        prev.innerText = "<";
        prev.onclick = function () {
            currentDate.setMonth(currentDate.getMonth() - 1);
            renderCalendar();
        };

        const next = document.createElement("button");
        next.innerText = ">";
        next.onclick = function () {
            currentDate.setMonth(currentDate.getMonth() + 1);
            renderCalendar();
        };

        /* Month Dropdown */
        const monthSelect = document.createElement("select");
        const months = [
            "January","February","March","April","May","June",
            "July","August","September","October","November","December"
        ];

        months.forEach((m, index) => {
            let option = document.createElement("option");
            option.value = index;
            option.textContent = m;
            if(index === month) option.selected = true;
            monthSelect.appendChild(option);
        });

        monthSelect.onchange = function(){
            currentDate.setMonth(this.value);
            renderCalendar();
        };

        /* Year Dropdown (Past 100 Years) */
        const yearSelect = document.createElement("select");
        const currentYear = new Date().getFullYear();

        for(let y = currentYear; y >= currentYear - 100; y--){
            let option = document.createElement("option");
            option.value = y;
            option.textContent = y;
            if(y === year) option.selected = true;
            yearSelect.appendChild(option);
        }

        yearSelect.onchange = function(){
            currentDate.setFullYear(this.value);
            renderCalendar();
        };

        header.appendChild(prev);
        header.appendChild(monthSelect);
        header.appendChild(yearSelect);
        header.appendChild(next);

        calendar.appendChild(header);

        /* DAYS GRID */
        const daysContainer = document.createElement("div");
        daysContainer.classList.add("calendar-days");

        const firstDay = new Date(year, month, 1).getDay();
        const totalDays = new Date(year, month + 1, 0).getDate();

        for (let i = 0; i < firstDay; i++) {
            daysContainer.appendChild(document.createElement("div"));
        }

        for (let i = 1; i <= totalDays; i++) {
            const day = document.createElement("div");
            day.innerText = i;

            day.addEventListener("click", function () {
                dobInput.value = `${year}-${month + 1}-${i}`;
                calendar.style.display = "none";
            });

            daysContainer.appendChild(day);
        }

        calendar.appendChild(daysContainer);
    }



    
   //REGISTER SUBMIT//

const form = document.getElementById("registerForm");

form.addEventListener("submit", function(e){
    e.preventDefault();

    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirmPassword").value;

    if(password !== confirm){
        alert("Passwords do not match!");
        return;
    }

    // Show location modal
    document.getElementById("locationModal").style.display = "flex";

});
const successBtn = document.getElementById("successOkBtn");

successBtn.addEventListener("click", function(){
    document.getElementById("successModal").style.display = "none";
    window.location.href = "login.html";
});

});



/* =========================
   LOCATION FUNCTIONS
========================= */
function allowLocation() {
    navigator.geolocation.getCurrentPosition(
        function (position) {
            finishRegister(
                position.coords.latitude,
                position.coords.longitude
            );
        },
        function () {
            // If user denies browser permission
            finishRegister(null, null);
        }
    );
}

function denyLocation() {
    finishRegister(null, null);
}

function finishRegister(lat, lon) {

    const userData = {
        firstname: document.getElementById("firstname").value,
        middlename: document.getElementById("middlename").value,
        lastname: document.getElementById("lastname").value,
        username: document.getElementById("username").value,
        gender: document.getElementById("gender").value,
        email: document.getElementById("email").value,
        age: document.getElementById("age").value,
        dob: document.getElementById("dob").value,
        password: document.getElementById("password").value,
        latitude: lat,
        longitude: lon
    };

    fetch("http://localhost:8080/api/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    })
    .then(response => response.text())
    .then(data => {

        document.getElementById("locationModal").style.display = "none";
        document.getElementById("successModal").style.display = "flex";

    })
    .catch(error => {
        console.error("Error:", error);
        alert("Server Error!");
    });
}