import { type FC, type KeyboardEvent } from "react";
import { Modal, Button } from 'react-bootstrap';
import Typewriter from 'typewriter-effect';

import "../styles/modal.scss";

import { useUsernameModal } from "../hooks/useUsernameModal";

export const UsernameModal: FC = () => {
    const {
        usernameRef,
        show,
        inputValue,
        isTypingFinished,
        handleInputChange,
        connectionHandler,
        handleClose,
        handleTypingComplete
    } = useUsernameModal();

    if (!show) return null;

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && inputValue.trim() && isTypingFinished) {
            connectionHandler();
        }
    };

    const appDescription =
        "Welcome to Paint Online! This is a real-time collaborative drawing platform. " +
        "You can draw shapes, lines, or use the brush and eraser. " +
        "Every stroke you make is synchronized instantly with everyone in the room via WebSockets. " +
        "Please enter your name below to join the canvas and start creating together.";

    return (
        <Modal
            show={show}
            onHide={handleClose}
            backdrop="static"
            keyboard={true}
        >
            <Modal.Header closeButton={isTypingFinished}>
                <Modal.Title>About Paint Online</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <div className="app-description-text mb-4" style={{ minHeight: '80px', color: '#555', fontSize: '0.95rem', lineHeight: '1.5' }}>
                    <Typewriter
                        onInit={(typewriter) => {
                            typewriter
                                .typeString(appDescription)
                                .changeDelay(25)
                                .callFunction(() => {
                                    handleTypingComplete();
                                })
                                .start();
                        }}
                        options={{
                            cursor: "▮",
                            delay: 25
                        }}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="usernameInput" className="form-label font-weight-bold">Enter your name:</label>
                    <input
                        id="usernameInput"
                        type="text"
                        ref={usernameRef}
                        value={inputValue}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                        className="form-control"
                        placeholder={isTypingFinished ? "e.g. Olexander, Oleg..." : "Waiting for description to finish..."}
                        disabled={!isTypingFinished}
                        autoFocus
                    />
                </div>
            </Modal.Body>
            <Modal.Footer>
                <Button
                    className="btn-primary-custom"
                    onClick={connectionHandler}
                    disabled={!inputValue.trim() || !isTypingFinished}
                >
                    Enter Room
                </Button>
            </Modal.Footer>
        </Modal>
    );
};