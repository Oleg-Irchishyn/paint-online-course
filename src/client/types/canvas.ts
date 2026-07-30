export interface BrushDraw {
  type: "brush";
  x: number;
  y: number;
}

export interface RectDraw {
  type: "rect";
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

export interface EraserDraw {
  type: "eraser";
  x: number;
  y: number;
  lineWidth: number;
}

export interface StraightLineDraw {
  type: "line";
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  color: string;
  lineWidth: number;
}

export interface CircleDraw {
  type: "circle";
  x: number;
  y: number;
  r: number;
  strokeColor: string;
  fillColor: string;
  lineWidth: number;
}

export interface FinishDraw {
  type: "finish";
}

export type FigureType =
  | BrushDraw
  | RectDraw
  | EraserDraw
  | StraightLineDraw
  | CircleDraw
  | FinishDraw;

export interface SettingsPayload {
  type: "fillColor" | "strokeColor" | "lineWidth" | "undo" | "redo";
  value?: string | number;
}

export interface SettingsMessage {
  method: "settings";
  id: string;
  settings: SettingsPayload;
}

export interface RoomSettingsSnapshot {
  fillColor?: string;
  strokeColor?: string;
  lineWidth?: number;
}

export interface SettingsSyncMessage {
  method: "settings-sync";
  id: string;
  settings: RoomSettingsSnapshot;
}

export interface DrawMessage {
  method: "draw";
  id: string;
  figure: FigureType;
}

export interface ConnectionMessage {
  method: "connection";
  username: string;
  message: string;
}

export type WSResponse = DrawMessage | ConnectionMessage | SettingsMessage | SettingsSyncMessage;
