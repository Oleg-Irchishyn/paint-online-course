import { useRef, useEffect } from "react";
import { observer } from "mobx-react-lite";
import { useCanvas } from "../hooks/useCanvas";
import { UsernameModal } from "./UserNameModal";
import { AlertNotification } from "./AlertNotification";
import { useWindowSize } from "../hooks/useWindowSize";
import canvasState from "../store/canvasState";
import "../styles/canvas.scss";

export const Canvas = observer(() => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    const { canvasDimensions } = useWindowSize();
    const { onMouseHandler, onTouchHandler, fetchCanvas } = useCanvas(canvasRef);

    useEffect(() => {
        if (canvasRef.current) {
            canvasState.undoList = [];
            canvasState.redoList = [];
            fetchCanvas();
        }
    }, [canvasDimensions.width, canvasDimensions.height, fetchCanvas]);

    return (
        <div className="canvas">
            <AlertNotification />
            <UsernameModal />

            <canvas
                ref={canvasRef}
                width={canvasDimensions.width}
                height={canvasDimensions.height}
                onMouseUp={onMouseHandler}
                onTouchEnd={onTouchHandler}
            />
        </div>
    );
});