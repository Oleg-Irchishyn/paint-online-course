import Tool from "./Tool";
import canvasState from "../store/canvasState"; // 🚀 ДОДАНО ДЛЯ UNDO

export default class Eraser extends Tool {
  constructor(
    canvas: HTMLCanvasElement,
    socket: WebSocket,
    id: string | number,
  ) {
    super(canvas, socket, id);
    this.listen();
  }

  listen() {
    this.canvas.onmousemove = this.mouseMoveHandler.bind(this);
    this.canvas.onmousedown = this.mouseDownHandler.bind(this);
    this.canvas.onmouseup = this.mouseUpHandler.bind(this);
  }

  mouseUpHandler() {
    this.mouseDown = false;
    this.socket.send(
      JSON.stringify({
        method: "draw",
        id: this.id,
        figure: {
          type: "finish",
        },
      }),
    );
  }

  mouseDownHandler(e: MouseEvent) {
    this.mouseDown = true;
    if (this.ctx) {
      // 🚀 ФІКС ДЛЯ UNDO: Зберігаємо знімок екрана ДО затирання
      canvasState.pushToUndo(this.canvas.toDataURL());

      this.ctx.beginPath();
      const rect = this.canvas.getBoundingClientRect();
      this.ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    }
  }

  mouseMoveHandler(e: MouseEvent) {
    if (this.mouseDown) {
      const rect = this.canvas.getBoundingClientRect();
      this.socket.send(
        JSON.stringify({
          method: "draw",
          id: this.id,
          figure: {
            type: "eraser",
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            lineWidth: this.ctx?.lineWidth || 1,
          },
        }),
      );
    }
  }

  static draw(
    ctx: CanvasRenderingContext2D | null,
    x: number,
    y: number,
    lineWidth: number,
  ) {
    if (ctx) {
      const currentStroke = ctx.strokeStyle;
      const currentWidth = ctx.lineWidth;

      ctx.strokeStyle = "white";
      ctx.lineWidth = lineWidth;

      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.strokeStyle = currentStroke;
      ctx.lineWidth = currentWidth;
    }
  }
}
