const express = require("express");
const http = require("http");
const WebSocket = require("ws");
const { handleEvent } = require("./game");

const app = express();
app.use(express.json());

// HTTP test route
app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

// create server
const server = http.createServer(app);

// websocket layer
const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
    ws.on("message", (msg) => {
        try {
            const event = JSON.parse(msg);
            handleEvent(event, ws, wss);
        } catch (e) {
            console.log("bad message");
        }
    });

    ws.send(JSON.stringify({ type: "welcome" }));
});

module.exports = server;