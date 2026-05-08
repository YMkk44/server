npm install express ws
const { createHttpServer } = require("./src/server/httpServer");
const { createWSServer } = require("./src/server/wsServer");

const server = createHttpServer();
createWSServer(server);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Multiplayer backend running on port ${PORT}`);
});