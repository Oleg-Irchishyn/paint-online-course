import type { SyntheticEvent } from "react";
import toolState from "../store/toolState";
import canvasState from "../store/canvasState";

const useSettingsBar = () => {
    const changeStrokeColor = (e: SyntheticEvent<HTMLInputElement>) => {
        const target = e.currentTarget.value;
        toolState.setStrokeColor(target);

        // 🚀 Синхронізуємо обводку
        canvasState.socket?.send(JSON.stringify({
            method: "settings",
            id: canvasState.sessionId,
            settings: { type: "strokeColor", value: target }
        }));
    };

    const changeLineWidth = (e: SyntheticEvent<HTMLInputElement>) => {
        const target = e.currentTarget.value;
        toolState.setLineWidth(target);

        // 🚀 Синхронізуємо товщину
        canvasState.socket?.send(JSON.stringify({
            method: "settings",
            id: canvasState.sessionId,
            settings: { type: "lineWidth", value: Number(target) }
        }));
    };

    return {
        changeStrokeColor,
        changeLineWidth,
    };
};

export default useSettingsBar;