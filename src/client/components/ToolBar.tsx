import { observer } from "mobx-react-lite";

import "../styles/toolbar.scss";

import useToolBar from "../hooks/useToolbar";
import { ToolbarButton } from "./ToolbarButton";
import { TOOLS_CONFIG } from "../const/toolbar";
import toolState from "../store/toolState";

export const ToolBar = observer(() => {
    const { changeTool, changeColor, SYSTEM_BUTTONS_CONFIG } = useToolBar();

    return (
        <div className="toolbar">
            {TOOLS_CONFIG.map((tool) => (
                <ToolbarButton
                    key={tool.className}
                    className={tool.className}
                    onClick={() => changeTool(tool.toolClass)}
                />
            ))}

            <div className="toolbar-color-container">
                <label className="toolbar__label" htmlFor="toolbar-color">Palette:</label>
                <input id="toolbar-color" onInput={changeColor} type="color" value={toolState.fillColor} />
            </div>

            {SYSTEM_BUTTONS_CONFIG.map((btn) => (
                <ToolbarButton
                    key={btn.className}
                    className={btn.className}
                    onClick={btn.onClick}
                />
            ))}
        </div>
    );
});