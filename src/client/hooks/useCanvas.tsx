import { useCallback, useEffect, type RefObject } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import canvasState from "../store/canvasState";
import toolState from "../store/toolState";
import Brush from "../tools/Brush";
import Rect from "../tools/Rect";
import Eraser from "../tools/Eraser";
import StraightLine from "../tools/StraightLine";
import Circle from "../tools/Circle";
import { type WSResponse, type FigureType, type SettingsPayload } from "../types/canvas";

const handleSettingsMessage = (settings: SettingsPayload) => {
    const { type, value } = settings;
    switch (type) {
        case "fillColor":
            if (typeof value === "string") toolState.setFillColor(value);
            break;
        case "strokeColor":
            if (typeof value === "string") toolState.setStrokeColor(value);
            break;
        case "lineWidth":
            if (value !== undefined) toolState.setLineWidth(value);
            break;
        case "undo":
            canvasState.undo();
            break;
        case "redo":
            canvasState.redo();
            break;
        default:
            break;
    }
};

const handleDrawMessage = (
    figure: FigureType,
    ctx: CanvasRenderingContext2D | null
) => {
    switch (figure.type) {
        case "brush":
            Brush.draw(ctx, figure.x, figure.y);
            break;
        case "rect":
            Rect.staticDraw(ctx, figure.x, figure.y, figure.width, figure.height, figure.color);
            break;
        case "eraser":
            Eraser.draw(ctx, figure.x, figure.y, figure.lineWidth);
            break;
        case "line":
            StraightLine.staticDraw(ctx, figure.startX, figure.startY, figure.endX, figure.endY, figure.color, figure.lineWidth);
            break;
        case "circle":
            Circle.staticDraw(ctx, figure.x, figure.y, figure.r, figure.strokeColor, figure.fillColor, figure.lineWidth);
            break;
        case "finish":
            ctx?.beginPath();
            break;
        default:
            break;
    }
};

export const useCanvas = (canvasRef: RefObject<HTMLCanvasElement | null>) => {
    const params = useParams<{ id: string }>();
    const currentUsername = canvasState.username;

    const onMouseHandler = async () => {
        try {
            await axios.post(
                `${import.meta.env.VITE_SERVER_URL}/image?id=${params.id}`,
                { img: canvasRef.current?.toDataURL() }
            );
        } catch (e) {
            console.error("Image saving error:", e);
        }
    };

    const fetchCanvas = useCallback(async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/image?id=${params.id}`);
            if (!response?.data?.img) return;
            const img = new Image();
            img.src = response.data.img;

            img.onload = () => {
                const canvas = canvasRef.current;
                if (canvas) {
                    const ctx = canvas.getContext('2d');
                    if (ctx) {
                        ctx.clearRect(0, 0, canvas.width, canvas.height);
                        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                    }
                }
            };
        } catch (e) {
            console.error("Initial canvas state error:", e);
        }
    }, [params.id, canvasRef]);

    useEffect(() => {
        if (canvasRef.current) {
            canvasState.setCanvas(canvasRef.current);
            fetchCanvas();
        }
    }, [fetchCanvas, canvasRef]);

    useEffect(() => {
        if (!currentUsername || !params.id) return;

        const wsUrl = import.meta.env.VITE_WEB_SOCKET_URL;
        const socket = new WebSocket(`${wsUrl}/websocket?id=${params.id}`);

        canvasState.setSocket(socket);
        canvasState.setSessionId(params.id);

        if (canvasRef.current) {
            toolState.setTool(new Brush(canvasRef.current, socket, params.id));
        }

        socket.onopen = () => {
            console.log("WebSocket connect is opened!");
            socket.send(JSON.stringify({
                id: params.id,
                username: currentUsername,
                method: "connection"
            }));
        };

        socket.onmessage = (event) => {
            try {
                const msg: WSResponse = JSON.parse(event.data);

                switch (msg.method) {
                    case 'connection':
                        if (msg.username) {
                            if (msg.username !== currentUsername) {
                                canvasState.addAlert(`User: ${msg.username} has connected for painting`, "success");
                            } else {
                                canvasState.addAlert(`You have successfully entered as ${msg.username}`, "info");
                            }
                        }
                        console.log(`User with username=${msg.username} has connected`);
                        break;

                    case 'settings':
                        handleSettingsMessage(msg.settings);
                        break;

                    case 'settings-sync': {
                        const { fillColor, strokeColor, lineWidth } = msg.settings;
                        if (fillColor !== undefined) toolState.setFillColor(fillColor);
                        if (strokeColor !== undefined) toolState.setStrokeColor(strokeColor);
                        if (lineWidth !== undefined) toolState.setLineWidth(lineWidth);
                        break;
                    }

                    case 'draw': {
                        const ctx = canvasRef.current?.getContext('2d') || null;
                        handleDrawMessage(msg.figure, ctx);
                        break;
                    }

                    default:
                        break;
                }
            } catch (error) {
                console.error("Message connection error:", error);
            }
        };

        return () => {
            console.log("Closing old socket...");
            socket.close();
        };

    }, [params.id, currentUsername, canvasRef]);

    return { onMouseHandler, onTouchHandler: onMouseHandler, fetchCanvas };
};