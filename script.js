const sosButton = document.getElementById("sosBtn");
const status = document.getElementById("status");

let map;
let marker;

// ---------------- DISPLAY MAP ----------------

function showMap(latitude, longitude) {

    if (!map) {

        map = L.map("map").setView([latitude, longitude], 16);

        L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "&copy; OpenStreetMap contributors"
        }).addTo(map);

        marker = L.marker([latitude, longitude])
            .addTo(map)
            .bindPopup("🚨 Emergency Location")
            .openPopup();

    } else {

        map.setView([latitude, longitude], 16);
        marker.setLatLng([latitude, longitude]);

    }
}

// ---------------- SOS BUTTON ----------------

sosButton.addEventListener("click", function () {

    let userId = localStorage.getItem("user_id");

    if (!userId) {
        alert("Please login first!");
        window.location.href = "login.html";
        return;
    }

    status.innerHTML = "📍 Finding your location...";

    navigator.geolocation.getCurrentPosition(

        function (position) {

            let latitude = position.coords.latitude;
            let longitude = position.coords.longitude;

            // Show Map
            showMap(latitude, longitude);

            status.innerHTML = "🚨 Sending Emergency Alert...";

            // Send to Backend
            fetch("http://127.0.0.1:5000/emergency", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    user_id: userId,
                    latitude: latitude,
                    longitude: longitude

                })

            })

            .then(response => response.json())

            .then(data => {

                console.log(data);

                status.innerHTML = "✅ Emergency Alert Sent Successfully!";
                status.style.color = "green";
                status.style.fontWeight = "bold";

                alert("🚨 SOS Alert Sent Successfully!");

            })

            .catch(error => {

                console.error(error);

                status.innerHTML = "❌ Failed to Send Emergency Alert";
                status.style.color = "red";

            });

        },

        function () {

            status.innerHTML = "❌ Location Permission Denied";
            status.style.color = "red";

        }

    );

});