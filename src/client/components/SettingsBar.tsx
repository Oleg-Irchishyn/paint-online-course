import useSettingsBar from "../hooks/useSettingsBar";
import { LineWidthInput } from "./LineWidthInput";
import { StrokeColorInput } from "./StrokeColorInput";

import "../styles/toolbar.scss";

export const SettingsBar = () => {
    const { changeLineWidth, changeStrokeColor } = useSettingsBar();

    return (
        <div className="setting-bar">
            <div className="setting-item">
                <LineWidthInput onChange={changeLineWidth} />
            </div>

            <div className="setting-item">
                <StrokeColorInput onInput={changeStrokeColor} />
            </div>
        </div>
    );
};