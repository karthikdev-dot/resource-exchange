// ------------------------------
// GLOBAL VARIABLES
// ------------------------------

let userLat = null;
let userLng = null;


// ------------------------------
// GET USER LOCATION
// ------------------------------

navigator.geolocation.getCurrentPosition(successLocation, errorLocation);


function successLocation(position){

    userLat = position.coords.latitude;
    userLng = position.coords.longitude;

    console.log("User Location:", userLat, userLng);

    sendLocationToBackend();

}


function errorLocation(){

    alert("Please allow location access to see nearby resources.");

}


// ------------------------------
// SEND LOCATION TO BACKEND
// ------------------------------

function sendLocationToBackend(){

fetch("http://localhost:8080/api/resources/nearby?lat=" + userLat + "&lng=" + userLng)

.then(response => response.json())

.then(data => {

    console.log("Nearby Resources:", data);

    // Later you can render cards dynamically here

})

.catch(error => {

    console.error("Error fetching resources:", error);

});

}


// ------------------------------
// SEARCH FUNCTION
// ------------------------------

function handleSearch(event){

if(event.key === "Enter"){

    const item = document.getElementById("searchInput").value;

    window.location.href =
    "map.html?item=" + item +
    "&lat=" + userLat +
    "&lng=" + userLng;

}

}


// ------------------------------
// MENU FUNCTIONS
// ------------------------------

function toggleMenu(){

document.getElementById("sideMenu").style.right = "0";
document.getElementById("overlay").style.display = "block";

}


function closeMenu(){

document.getElementById("sideMenu").style.right = "-250px";
document.getElementById("overlay").style.display = "none";

}


// ------------------------------
// MENU NAVIGATION
// ------------------------------

function openProfile(){

window.location.href = "profile.html";

}


function openAddResource(){

window.location.href = "addresource.html";

}

function openMyItems(){

document.getElementById("myItemsPanel").classList.add("active");

closeMenu();

}

function closeMyItems(){

document.getElementById("myItemsPanel").classList.remove("active");

}
function logout(){

localStorage.removeItem("token");

window.location.href = "login.html";

}


// ------------------------------
// OPEN ITEM (CARD CLICK)
// ------------------------------

function openItem(item){

window.location.href =
"map.html?item=" + item +
"&lat=" + userLat +
"&lng=" + userLng;

}


function deleteItem(button){

const itemCard = button.closest(".item-card");

itemCard.remove();

}

function editItem(button){

const itemCard = button.closest(".item-card");

const title = itemCard.querySelector("h3");

const newTitle = prompt("Edit item name:", title.innerText);

if(newTitle){
title.innerText = newTitle;
}

}