import type { SyntheticEvent } from "react";
import canvasState from "../store/canvasState";
import toolState from "../store/toolState";
import type Tool from "../tools/Tool";

const useToolBar = () => {
    const changeTool = <T extends Tool>(
        ToolClass: new (canvas: HTMLCanvasElement, socket: WebSocket, id: string | number) => T
    ) => {
        if (canvasState.canvas && canvasState.socket && canvasState.sessionId) {
            toolState.setTool(
                new ToolClass(
                    canvasState.canvas,
                    canvasState.socket,
                    canvasState.sessionId
                )
            );
        } else {
            console.warn("Канвас, сокет або сесія ще не ініціалізовані!");
        }
    };

    const download = () => {
        if (canvasState.canvas) {
            const dataUrl = canvasState.canvas.toDataURL();
            const a = document.createElement('a');
            a.href = dataUrl;
            a.download = canvasState.sessionId + '.png';
            document.body.appendChild(a);
            a.click();
            a.remove();
        }
    };

    const changeColor = (e: SyntheticEvent<HTMLInputElement>) => {
        const target = e.currentTarget.value;
        toolState.setStrokeColor(target);
        toolState.setFillColor(target);

        canvasState.socket?.send(JSON.stringify({
            method: "settings",
            id: canvasState.sessionId,
            settings: { type: "fillColor", value: target }
        }));
    };

    const sendUndo = () => {
        canvasState.socket?.send(JSON.stringify({
            method: "settings",
            id: canvasState.sessionId,
            settings: { type: "undo" }
        }));
    };

    const sendRedo = () => {
        canvasState.socket?.send(JSON.stringify({
            method: "settings",
            id: canvasState.sessionId,
            settings: { type: "redo" }
        }));
    };

    const SYSTEM_BUTTONS_CONFIG = [
        { className: "undo", onClick: sendUndo },
        { className: "redo", onClick: sendRedo },
        { className: "save", onClick: download },
    ];

    return {
        changeTool,
        download,
        changeColor,
        SYSTEM_BUTTONS_CONFIG
    };
};

export default useToolBar;