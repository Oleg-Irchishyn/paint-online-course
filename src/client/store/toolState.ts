import { makeAutoObservable } from "mobx";
import Tool from "../tools/Tool";

const STORAGE_KEY = "paint-online:toolSettings";

interface StoredSettings {
  strokeColor: string;
  fillColor: string;
  lineWidth: number;
}

const loadStoredSettings = (): Partial<StoredSettings> => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

class ToolState {
  tool: Tool | null = null;
  strokeColor: string;
  fillColor: string;
  lineWidth: number;

  constructor() {
    const stored = loadStoredSettings();
    this.strokeColor = stored.strokeColor ?? "#000000";
    this.fillColor = stored.fillColor ?? "#000000";
    this.lineWidth = stored.lineWidth ?? 1;
    makeAutoObservable(this);
  }

  private persist() {
    const settings: StoredSettings = {
      strokeColor: this.strokeColor,
      fillColor: this.fillColor,
      lineWidth: this.lineWidth,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  }

  setTool(tool: Tool) {
    this.tool = tool;
    if (this.tool) {
      this.tool.strokeColor = this.strokeColor;
      this.tool.fillColor = this.fillColor;
      this.tool.lineWidth = this.lineWidth;
    }
  }

  setStrokeColor(color: string) {
    this.strokeColor = color;
    if (this.tool) {
      this.tool.strokeColor = color;
    }
    this.persist();
  }

  setFillColor(color: string) {
    this.fillColor = color;
    if (this.tool) {
      this.tool.fillColor = color;
    }
    this.persist();
  }

  setLineWidth(width: string | number) {
    let numWidth = Number(width);

    if (!numWidth || numWidth < 1 || Number.isNaN(numWidth)) {
      numWidth = 1;
    }

    this.lineWidth = numWidth;
    if (this.tool) {
      this.tool.lineWidth = numWidth;
    }
    this.persist();
  }
}

export default new ToolState();