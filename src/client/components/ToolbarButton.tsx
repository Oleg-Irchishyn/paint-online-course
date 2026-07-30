import { type FC } from "react";

interface ToolbarButtonProps {
    className: string;
    onClick: () => void;
}

export const ToolbarButton: FC<ToolbarButtonProps> = ({ className, onClick }) => {
    return (
        <button
            type="button"
            className={`toolbar__btn ${className}`}
            onClick={onClick}
        />
    );
};