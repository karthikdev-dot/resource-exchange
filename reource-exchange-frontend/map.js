
let routingControl = null;
let animatedLine = null;
let animationTimer = null
// Get user location from URL
const params = new URLSearchParams(window.location.search);
const userLat = parseFloat(params.get("lat")) || 17.4948;  // default Kukatpally
const userLng = parseFloat(params.get("lng")) || 78.3996;
const searchItem = params.get("item") || "";

// Initialize map
const map = L.map('map').setView([userLat, userLng], 13);

// Clean light map
L.tileLayer(
'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
{
    attribution: '&copy; OpenStreetMap & Carto'
}).addTo(map);

// Fast smooth zoom
setTimeout(() => {
    map.flyTo([userLat, userLng], 16, {
        duration: 1.1
    });
}, 400);

// User marker
L.circleMarker([userLat, userLng], {
    radius: 8,
    color: '#007bff',
    fillColor: '#007bff',
    fillOpacity: 1
}).addTo(map).bindPopup("You are here").openPopup();




// 🔥 Dummy available users (for testing)
const users = [
    {
        name: "Bottle",
        owner: "Arjun",
        price: 200,
        lat: 17.4975,
        lng: 78.3920,
        distance: 1.25
    },
    {
        name: "Steel Bottle",
        owner: "Rahul",
        price: 120,
        lat: 17.4900,
        lng: 78.4050,
        distance: 0.95
    },
    {
        name: "Water Bottle",
        owner: "Priya",
        price: 60,
        lat: 17.5020,
        lng: 78.3980,
        distance: 1.80
    }
];

// Filter search
const filtered = searchItem
    ? users.filter(u =>
        u.name.toLowerCase().includes(searchItem.toLowerCase()))
    : users;


// If no results
if (filtered.length === 0) {
    showMessage("Your searched item is currently unavailable");
} else {

    filtered.forEach(user => {

        const marker = L.marker([user.lat, user.lng]).addTo(map);

        const popupContent = `
            <div class="popup-card">
                <h3>${user.name}</h3>
                <p><b>Owner:</b> ${user.owner}</p>
                <p><b>Price:</b> ₹${user.price}</p>
                <p><b>Distance:</b> ${user.distance} km</p>
                <button class="chat-btn"
                    onclick="showRoute(${user.lat}, ${user.lng})">
                    Show Route
                </button>
            </div>
        `;

        marker.bindPopup(popupContent, {
            closeButton: true,
            autoClose: true,
            closeOnClick: false
        });
        
    });
    
}


// 🔵 Show Blue Route
function showRoute(destLat, destLng) {

    // remove previous routing control
    if (routingControl) {
        map.removeControl(routingControl);
        routingControl = null;
    }

    // remove previous animated route
    if (animatedLine) {
        map.removeLayer(animatedLine);
        animatedLine = null;
    }

    // stop previous animation
    if (animationTimer) {
        clearTimeout(animationTimer);
    }

    routingControl = L.Routing.control({
        waypoints: [
            L.latLng(userLat, userLng),
            L.latLng(destLat, destLng)
        ],
        routeWhileDragging: false,
        show: false,
        addWaypoints: false,

        // hide default route
        lineOptions: {
            styles: [{ opacity: 0 }]
        },

        createMarker: function () { return null; }

    }).addTo(map);


    routingControl.on('routesfound', function (e) {

        const route = e.routes[0].coordinates;
        let index = 0;

        animatedLine = L.polyline([], {
            color: "blue",
            weight: 6
        }).addTo(map);

        function drawRoute() {

            if (index < route.length) {

                animatedLine.addLatLng(route[index]);

                index++;

                animationTimer = setTimeout(drawRoute, 25);

            }

        }

        drawRoute();

    });

}


// ❌ Unavailable message
function showMessage(msg) {
    const div = document.createElement("div");
    div.innerHTML = `
        <div style="
            position:absolute;
            top:20px;
            left:50%;
            transform:translateX(-50%);
            background:white;
            padding:15px 25px;
            border-radius:25px;
            box-shadow:0 8px 20px rgba(0,0,0,0.2);
            font-weight:600;
            z-index:1000;">
            ❌ ${msg}
        </div>
    `;
    document.body.appendChild(div);
}