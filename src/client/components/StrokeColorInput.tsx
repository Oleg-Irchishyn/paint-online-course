import { type FC, type SyntheticEvent } from "react";
import { observer } from "mobx-react-lite";

import toolState from "../store/toolState";

interface StrokeColorInputProps {
    onInput: (e: SyntheticEvent<HTMLInputElement>) => void;
}

export const StrokeColorInput: FC<StrokeColorInputProps> = observer(({ onInput }) => {
    return (
        <>
            <label htmlFor="stroke-color">Stroke color:</label>
            <input
                onInput={onInput}
                id="stroke-color"
                type="color"
                value={toolState.strokeColor}
            />
        </>
    );
});