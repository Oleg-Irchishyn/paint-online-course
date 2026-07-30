import Tool from "./Tool";
import canvasState from "../store/canvasState"; // 🚀 ДОДАНО ДЛЯ UNDO

export default class StraightLine extends Tool {
  startX: number = 0;
  startY: number = 0;
  saved: string = "";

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

  mouseUpHandler(e: MouseEvent) {
    this.mouseDown = false;
    const rect = this.canvas.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    this.socket.send(
      JSON.stringify({
        method: "draw",
        id: this.id,
        figure: {
          type: "line",
          startX: this.startX,
          startY: this.startY,
          endX: currentX,
          endY: currentY,
          color: this.ctx?.strokeStyle,
          lineWidth: this.ctx?.lineWidth,
        },
      }),
    );
  }

  mouseDownHandler(e: MouseEvent) {
    this.mouseDown = true;
    if (this.ctx) {
      // 🚀 ФІКС ДЛЯ UNDO: Зберігаємо стан полотна ДО накладання нової лінії
      canvasState.pushToUndo(this.canvas.toDataURL());

      const rect = this.canvas.getBoundingClientRect();
      this.startX = e.clientX - rect.left;
      this.startY = e.clientY - rect.top;
      this.saved = this.canvas.toDataURL();
    }
  }

  mouseMoveHandler(e: MouseEvent) {
    if (this.mouseDown) {
      const rect = this.canvas.getBoundingClientRect();
      const currentX = e.clientX - rect.left;
      const currentY = e.clientY - rect.top;
      this.localDraw(currentX, currentY);
    }
  }

  localDraw(x: number, y: number) {
    if (this.ctx) {
      const img = new Image();
      img.src = this.saved;
      const currentStroke = this.ctx.strokeStyle;
      const currentWidth = this.ctx.lineWidth;

      img.onload = () => {
        if (this.ctx) {
          this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
          this.ctx.drawImage(img, 0, 0, this.canvas.width, this.canvas.height);
          this.ctx.beginPath();
          this.ctx.strokeStyle = currentStroke;
          this.ctx.lineWidth = currentWidth;
          this.ctx.moveTo(this.startX, this.startY);
          this.ctx.lineTo(x, y);
          this.ctx.stroke();
        }
      };
    }
  }

  static staticDraw(
    ctx: CanvasRenderingContext2D | null,
    startX: number,
    startY: number,
    endX: number,
    endY: number,
    color: string,
    lineWidth: number,
  ) {
    if (ctx) {
      const currentStroke = ctx.strokeStyle;
      const currentWidth = ctx.lineWidth;

      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();

      ctx.strokeStyle = currentStroke;
      ctx.lineWidth = currentWidth;
    }
  }
}
