const { createServer } = require("http");
const next = require("next");
const { WebSocketServer } = require("ws");

const app = next({ dev: true });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer((req, res) => handle(req, res));

  const wss = new WebSocketServer({ server });

  wss.on("connection", (ws) => {
    console.log("Client connected");

    ws.send(
      JSON.stringify({
        id: "sol",
        price: 160,
        change24h: 2,
        timestamp: Date.now(),
      })
    );
  });

  server.listen(3000, () => {
    console.log("> Ready on http://localhost:3000");
  });
});
