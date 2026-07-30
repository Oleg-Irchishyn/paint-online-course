export default class Tool {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D | null;
  socket: WebSocket;
  id: string | number;
  mouseDown: boolean = false;

  constructor(
    canvas: HTMLCanvasElement,
    socket: WebSocket,
    id: string | number,
  ) {
    this.canvas = canvas;
    this.socket = socket;
    this.id = id;
    this.ctx = canvas.getContext("2d");
    this.destroyEvents();
    this.setupTouchMirroring();
  }

  set strokeColor(color: string) {
    if (this.ctx) this.ctx.strokeStyle = color;
  }

  set fillColor(color: string) {
    if (this.ctx) this.ctx.fillStyle = color;
  }

  set lineWidth(width: number) {
    if (this.ctx) this.ctx.lineWidth = width;
  }

  destroyEvents() {
    this.canvas.onmousemove = null;
    this.canvas.onmousedown = null;
    this.canvas.onmouseup = null;
    this.canvas.ontouchstart = null;
    this.canvas.ontouchmove = null;
    this.canvas.ontouchend = null;
  }

  private setupTouchMirroring() {
    const getTouchEventData = (touch: Touch, type: string): MouseEvent => {
      return new MouseEvent(type, {
        clientX: touch.clientX,
        clientY: touch.clientY,
        bubbles: true,
        cancelable: true,
      });
    };

    this.canvas.ontouchstart = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
      const touch = e.touches[0];
      if (touch && this.canvas.onmousedown) {
        this.canvas.onmousedown(getTouchEventData(touch, "mousedown"));
      }
    };

    this.canvas.ontouchmove = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
      const touch = e.touches[0];
      if (touch && this.canvas.onmousemove) {
        this.canvas.onmousemove(getTouchEventData(touch, "mousemove"));
      }
    };

    this.canvas.ontouchend = (e: TouchEvent) => {
      if (e.cancelable) e.preventDefault();
      if (this.canvas.onmouseup) {
        const touch = e.changedTouches[0];
        if (touch) {
          this.canvas.onmouseup(getTouchEventData(touch, "mouseup"));
        }
      }
    };
  }
}
