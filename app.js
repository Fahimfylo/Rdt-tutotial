const express = require("express");
const app = express();
const path = require("path");
const http = require("http");
const { Server } = require("socket.io");

// HTTP server setup
const server = http.createServer(app);

// Socket.IO setup
const io = new Server(server);

// EJS and static files
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// Socket.IO connection
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  // Receive location from client
  socket.on("location", (data) => {
    const { latitude, longitude } = data;

    console.log("Location received:", latitude, longitude);

    // Broadcast location to all connected clients
    io.emit("recieve-location", {
      id: socket.id,
      latitude,
      longitude,
    });
  });

  // Handle user disconnection
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);

    io.emit("user-disconnected", socket.id);
  });
});

// Home route
app.get("/", (req, res) => {
  res.render("index");
});

// Start server
server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
