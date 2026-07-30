import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import expressWsInstance from 'express-ws';
import canvasRouter from './routes/canvas-router.js';

const PORT = process.env.PORT ?? process.env.SERVER_PORT ?? 5000;
const app = express();

const { getWss } = expressWsInstance(app);
const aWss = getWss();

const roomSettings = new Map();

app.use(express.json({ limit: '10mb' }));
app.use(cors({
    credentials: true,
    origin: process.env.CLIENT_URL ?? 'http://localhost:3000'
}));

app.ws('/websocket', (ws, req) => {
    const roomId = req.query.id;
    if (roomId) {
        ws.id = roomId;
    }

    ws.send(JSON.stringify({
        method: 'info',
        message: 'You have successfully connected'
    }));

    ws.on('message', (msg) => {
        try {
            const parsedMsg = JSON.parse(msg);

            switch (parsedMsg.method) {
                case 'connection': {
                    const savedSettings = roomSettings.get(parsedMsg.id);
                    if (savedSettings) {
                        ws.send(JSON.stringify({
                            method: 'settings-sync',
                            id: parsedMsg.id,
                            settings: savedSettings
                        }));
                    }
                    aWss.clients.forEach((client) => {
                        if (client.id === parsedMsg.id) {
                            client.send(JSON.stringify(parsedMsg));
                        }
                    });
                    break;
                }
                case 'settings': {
                    const { type, value } = parsedMsg.settings ?? {};
                    if ((type === 'fillColor' || type === 'strokeColor' || type === 'lineWidth') && value !== undefined) {
                        const current = roomSettings.get(parsedMsg.id) ?? {};
                        roomSettings.set(parsedMsg.id, { ...current, [type]: value });
                    }
                    aWss.clients.forEach((client) => {
                        if (client.id === parsedMsg.id) {
                            client.send(JSON.stringify(parsedMsg));
                        }
                    });
                    break;
                }
                case 'draw':
                    aWss.clients.forEach((client) => {
                        if (client.id === parsedMsg.id) {
                            client.send(JSON.stringify(parsedMsg));
                        }
                    });
                    break;
                default:
                    break;
            }
        } catch (e) {
            console.error("Message error on server", e);
        }
    });
});

app.use('/', canvasRouter); 

try {
    app.listen(PORT, () => console.log(`Server has started on PORT=${PORT}`));
} catch (e) {
    console.error("Помилка під час запуска сервера:", e);
}