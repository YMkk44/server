const gameState = {
    players: {},
    status: "waiting"
};

function handleEvent(event, ws, wss) {

    if (event.type === "join") {
        gameState.players[event.playerId] = {
            id: event.playerId,
            x: 0,
            y: 0
        };

        ws.send(JSON.stringify({
            type: "joined",
            state: gameState
        }));
    }

    if (event.type === "move") {
        const p = gameState.players[event.playerId];
        if (!p) return;

        p.x = event.x;
        p.y = event.y;

        broadcast(wss);
    }

    if (event.type === "start") {
        gameState.status = "live";
        broadcast(wss);
    }
}

function broadcast(wss) {
    wss.clients.forEach(c => {
        if (c.readyState === 1) {
            c.send(JSON.stringify({
                type: "state",
                state: gameState
            }));
        }
    });
}

module.exports = { handleEvent };