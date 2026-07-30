import { useState, useEffect } from "react";

export const useWindowSize = () => {
    const [size, setSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight,
    });

    useEffect(() => {
        const handleResize = () => {
            setSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const getCanvasDimensions = () => {
        if (size.width < 576) {
            return { width: size.width - 32, height: 350 };
        } else if (size.width < 768) {
            return { width: 500, height: 380 };
        } else {
            return { width: 600, height: 400 };
        }
    };

    return {
        ...size,
        canvasDimensions: getCanvasDimensions(),
        isMobile: size.width < 576,
    };
};