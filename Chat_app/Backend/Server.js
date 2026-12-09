const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.get("/", (req, res) => {
    res.send("Socket.IO Server Running");
});

io.on("connection", (socket) => {
    console.log("User Connected:", socket.id);

    socket.on("message", (msg) => {
        console.log("Received:", msg);

        io.emit("receive-message", msg);
    });

    socket.on("disconnect", () => {
        console.log("User Disconnected");
    });
});

server.listen(2000, () => {
    console.log("Server running on port 2000");
});