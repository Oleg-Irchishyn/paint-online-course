import { type FC, type SyntheticEvent } from "react";
import { observer } from "mobx-react-lite";
import toolState from "../store/toolState";

interface LineWidthInputProps {
    onChange: (e: SyntheticEvent<HTMLInputElement>) => void;
}

export const LineWidthInput: FC<LineWidthInputProps> = observer(({ onChange }) => {
    return (
        <>
            <label htmlFor="line-width">Line Width:</label>
            <input
                onChange={onChange}
                id="line-width"
                type="number"
                value={toolState.lineWidth}
                min={1}
                max={50}
            />
        </>
    );
});