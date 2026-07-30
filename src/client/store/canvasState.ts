import { makeAutoObservable } from "mobx";

export interface ICanvasAlert {
  id: string;
  message: string;
  variant: "success" | "info" | "warning" | "danger";
}

class CanvasState {
  canvas: HTMLCanvasElement | null = null;
  undoList: string[] = [];
  redoList: string[] = [];
  socket: WebSocket | null = null;
  sessionId: string | number | null = null;
  alerts: ICanvasAlert[] = [];
  username: string = "";

  constructor() {
    makeAutoObservable(this);
  }

  addAlert(message: string, variant: ICanvasAlert["variant"] = "info") {
    const id = crypto.randomUUID();

    this.alerts.push({ id, message, variant });

    setTimeout(() => {
      this.removeAlert(id);
    }, 5000);
  }

  removeAlert(id: string) {
    this.alerts = this.alerts.filter((alert) => alert.id !== id);
  }

  setSessionId(id: string | number | null) {
    this.sessionId = id;
  }

  setSocket(socket: WebSocket | null) {
    this.socket = socket;
  }

  setUsername(username: string) {
    this.username = username;
  }

  setCanvas(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
  }

  pushToUndo(data: string) {
    this.undoList.push(data);
  }

  pushToRedo(data: string) {
    this.redoList.push(data);
  }

  undo() {
    const ctx = this.canvas?.getContext("2d");

    if (this.undoList.length > 0) {
      const dataUrl = this.undoList.pop();

      const currentData = this.canvas?.toDataURL();
      if (currentData) this.redoList.push(currentData);

      const img = new Image();
      if (dataUrl) {
        img.src = dataUrl;
        img.onload = () => {
          ctx?.clearRect(
            0,
            0,
            this.canvas?.width || 0,
            this.canvas?.height || 0,
          );
          ctx?.drawImage(
            img,
            0,
            0,
            this.canvas?.width || 0,
            this.canvas?.height || 0,
          );
        };
      }
    } else {
      ctx?.clearRect(0, 0, this.canvas?.width || 0, this.canvas?.height || 0);
    }
  }

  redo() {
    const ctx = this.canvas?.getContext("2d");

    if (this.redoList.length > 0) {
      const dataUrl = this.redoList.pop();

      const currentData = this.canvas?.toDataURL();
      if (currentData) this.undoList.push(currentData);

      const img = new Image();
      if (dataUrl) {
        img.src = dataUrl;
        img.onload = () => {
          ctx?.clearRect(
            0,
            0,
            this.canvas?.width || 0,
            this.canvas?.height || 0,
          );
          ctx?.drawImage(
            img,
            0,
            0,
            this.canvas?.width || 0,
            this.canvas?.height || 0,
          );
        };
      }
    }
  }
}

export default new CanvasState();
