import { useRef, useState, useEffect, type ChangeEvent } from "react";
import canvasState from "../store/canvasState";

export const useUsernameModal = () => {
    const usernameRef = useRef<HTMLInputElement | null>(null);
    const [inputValue, setInputValue] = useState("");
    const [isTypingFinished, setIsTypingFinished] = useState(false);

    const savedName = sessionStorage.getItem("paint_username");

    const [show, setShow] = useState(!savedName);

    useEffect(() => {
        if (savedName) {
            canvasState.setUsername(savedName);
        }
    }, [savedName]);

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    const connectionHandler = () => {
        const enteredName = usernameRef.current?.value.trim();
        if (enteredName && isTypingFinished) {
            sessionStorage.setItem("paint_username", enteredName);
            canvasState.setUsername(enteredName);
            setShow(false);
        }
    };

    const handleClose = () => {
        const fallbackName = "John Doe";
        sessionStorage.setItem("paint_username", fallbackName);
        canvasState.setUsername(fallbackName);
        setShow(false);
    };

    const handleTypingComplete = () => {
        setIsTypingFinished(true);
    };

    return {
        usernameRef,
        show,
        inputValue,
        isTypingFinished,
        handleInputChange,
        connectionHandler,
        handleClose,
        handleTypingComplete
    };
};