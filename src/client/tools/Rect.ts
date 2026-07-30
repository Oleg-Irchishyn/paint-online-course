import Tool from "./Tool";
import canvasState from "../store/canvasState"; // 🚀 ДОДАНО ДЛЯ UNDO

export default class Rect extends Tool {
  startX: number = 0;
  startY: number = 0;
  width: number = 0;
  height: number = 0;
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

  mouseUpHandler() {
    this.mouseDown = false;
    this.socket.send(
      JSON.stringify({
        method: "draw",
        id: this.id,
        figure: {
          type: "rect",
          x: this.startX,
          y: this.startY,
          width: this.width,
          height: this.height,
          color: this.ctx?.fillStyle,
        },
      }),
    );
  }

  mouseDownHandler(e: MouseEvent) {
    this.mouseDown = true;
    if (this.ctx) {
      // 🚀 ФІКС ДЛЯ UNDO: Зберігаємо знімок екрана ДО початку створення прямокутника
      canvasState.pushToUndo(this.canvas.toDataURL());

      this.ctx.beginPath();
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

      this.width = currentX - this.startX;
      this.height = currentY - this.startY;

      this.draw(this.startX, this.startY, this.width, this.height);
    }
  }

  draw(x: number, y: number, w: number, h: number) {
    if (this.ctx) {
      const img = new Image();
      img.src = this.saved;

      const currentStroke = this.ctx.strokeStyle;
      const currentFill = this.ctx.fillStyle;
      const currentWidth = this.ctx.lineWidth;

      img.onload = () => {
        if (this.ctx) {
          this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
          this.ctx.drawImage(img, 0, 0, this.canvas.width, this.canvas.height);

          this.ctx.beginPath();

          this.ctx.strokeStyle = currentStroke;
          this.ctx.fillStyle = currentFill;
          this.ctx.lineWidth = currentWidth;

          this.ctx.rect(x, y, w, h);
          this.ctx.fill();
          this.ctx.stroke();
        }
      };
    }
  }

  static staticDraw(
    ctx: CanvasRenderingContext2D | null,
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
  ) {
    if (ctx) {
      const currentStroke = ctx.strokeStyle;
      const currentFill = ctx.fillStyle;
      const currentWidth = ctx.lineWidth;

      ctx.beginPath();

      ctx.strokeStyle = currentStroke;
      ctx.fillStyle = currentFill;
      ctx.lineWidth = currentWidth;
      ctx.fillStyle = color;

      ctx.rect(x, y, w, h);
      ctx.fill();
      ctx.stroke();
    }
  }
}
