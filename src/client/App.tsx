import { type FC } from 'react';
import "./styles/app.scss";
import { ToolBar } from './components/ToolBar';
import { SettingsBar } from './components/SettingsBar';
import { Canvas } from './components/Canvas';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

const App: FC = () => {
  const randomRoomId = `f${(+new Date()).toString(16)}`;

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="app">
        <Routes>
          <Route
            path='/:id'
            element={
              <>
                <ToolBar />
                <SettingsBar />
                <Canvas />
              </>
            }
          />
          <Route
            path="*"
            element={<Navigate to={`/${randomRoomId}`} replace />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;