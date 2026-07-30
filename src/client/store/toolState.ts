import { makeAutoObservable } from "mobx";
import Tool from "../tools/Tool";

class ToolState {
  tool: Tool | null = null;
  strokeColor: string = "#000000";
  fillColor: string = "#000000";
  lineWidth: number = 1;

  constructor() {
    makeAutoObservable(this);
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
  }

  setFillColor(color: string) {
    this.fillColor = color;
    if (this.tool) {
      this.tool.fillColor = color;
    }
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
  }
}

export default new ToolState();