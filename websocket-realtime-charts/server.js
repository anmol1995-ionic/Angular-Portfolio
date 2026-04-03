const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 });

wss.on('connection', ws => {
    console.log('Client connected');

    setInterval(() => {
        ws.send(JSON.stringify({
            value: Math.random() * 100
        }));
    }, 1000);
});

console.log("WebSocket server running on port 8080");
