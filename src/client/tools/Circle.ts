import Tool from "./Tool";
import canvasState from "../store/canvasState"; // 🚀 ДОДАНО ДЛЯ UNDO

export default class Circle extends Tool {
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

    const dX = currentX - this.startX;
    const dY = currentY - this.startY;
    const radius = Math.sqrt(dX * dX + dY * dY);

    this.socket.send(
      JSON.stringify({
        method: "draw",
        id: this.id,
        figure: {
          type: "circle",
          x: this.startX,
          y: this.startY,
          r: radius,
          strokeColor: this.ctx?.strokeStyle,
          fillColor: this.ctx?.fillStyle,
          lineWidth: this.ctx?.lineWidth,
        },
      }),
    );
  }

  mouseDownHandler(e: MouseEvent) {
    this.mouseDown = true;
    if (this.ctx) {
      // 🚀 ФІКС ДЛЯ UNDO: Зберігаємо знімок екрана ДО малювання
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

      const dX = currentX - this.startX;
      const dY = currentY - this.startY;
      const radius = Math.sqrt(dX * dX + dY * dY);

      this.localDraw(this.startX, this.startY, radius);
    }
  }

  localDraw(x: number, y: number, r: number) {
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
          this.ctx.arc(x, y, r, 0, 2 * Math.PI);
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
    r: number,
    strokeColor: string,
    fillColor: string,
    lineWidth: number,
  ) {
    if (ctx) {
      const currentStroke = ctx.strokeStyle;
      const currentFill = ctx.fillStyle;
      const currentWidth = ctx.lineWidth;

      ctx.beginPath();
      ctx.strokeStyle = strokeColor;
      ctx.fillStyle = fillColor;
      ctx.lineWidth = lineWidth;

      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = currentStroke;
      ctx.fillStyle = currentFill;
      ctx.lineWidth = currentWidth;
    }
  }
}
