const socket = io();

console.log("script loaded, socket id:", socket.id);

if (navigator.geolocation) {
  console.log("geolocation available");
  navigator.geolocation.watchPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      console.log("position:", latitude, longitude);
      socket.emit("location", { latitude, longitude });
    },
    (error) => {
      console.error("geolocation error:", error);
    },
    {
      enableHighAccuracy: true,
      timeout: 5000,
      maximumAge: 0,
    }
  );
} else {
  console.error("geolocation not available");
}

const map = L.map("map").setView([0, 0], 16);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "Ghost Studio",
}).addTo(map);

// Test marker to confirm map works
L.marker([0, 0]).addTo(map).bindPopup("Test marker - map works").openPopup();

const markers = {};

socket.on("recieve-location", (data) => {
  console.log("received location:", data);
  const { id, latitude, longitude } = data;
  map.setView([latitude, longitude]);
  if (markers[id]) {
    markers[id].setLatLng([latitude, longitude]);
  } else {
    markers[id] = L.marker([latitude, longitude]).addTo(map);
  }
});
