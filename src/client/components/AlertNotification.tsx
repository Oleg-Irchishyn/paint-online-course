import { type FC } from "react";
import { observer } from "mobx-react-lite";
import { Alert } from "react-bootstrap";

import "../styles/alertNotification.scss";

import canvasState from "../store/canvasState";

export const AlertNotification: FC = observer(() => {
    return (
        <div className="alert-notification-container">
            {canvasState.alerts.map((alert) => (
                <Alert
                    key={alert.id}
                    variant={alert.variant}
                    onClose={() => canvasState.removeAlert(alert.id)}
                    dismissible
                    className={`custom-alert alert-${alert.variant}`}
                >
                    {alert.message}
                </Alert>
            ))}
        </div>
    );
});