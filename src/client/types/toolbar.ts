import type Tool from "../tools/Tool";

export interface ToolConfig {
    className: string;
    toolClass: new (canvas: HTMLCanvasElement, socket: WebSocket, id: string | number) => Tool;
}