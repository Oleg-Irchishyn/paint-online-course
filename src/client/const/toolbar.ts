import Brush from "../tools/Brush";
import Circle from "../tools/Circle";
import Eraser from "../tools/Eraser";
import Rect from "../tools/Rect";
import StraightLine from "../tools/StraightLine";

import type { ToolConfig } from "../types/toolbar";

export const TOOLS_CONFIG: ToolConfig[] = [
    { className: "brush", toolClass: Brush },
    { className: "rect", toolClass: Rect },
    { className: "circle", toolClass: Circle },
    { className: "eraser", toolClass: Eraser },
    { className: "line", toolClass: StraightLine },
];
