import React, { useState, useEffect, useRef } from "react";
import { SecondsCounter } from "./SecondsCounter";

const Home = () => {
 
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

 
  const [mode, setMode] = useState("up"); 
  const [countdownInput, setCountdownInput] = useState("");

 
  const [alertInput, setAlertInput] = useState("");
  const [alertTarget, setAlertTarget] = useState(null);
  const alertShownRef = useRef(false); 

 
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSeconds((prev) => {
      
        if (mode === "down") {
          if (prev <= 0) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        }
      
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, mode]);

  useEffect(() => {
    if (
      alertTarget !== null &&
      seconds === alertTarget &&
      !alertShownRef.current
    ) {
      alertShownRef.current = true;
      alert(`¡Se alcanzó tu tiempo de ${alertTarget} segundos!`);
    }
  }, [seconds, alertTarget]);

  const handlePause = () => setIsRunning(false);
  const handleResume = () => setIsRunning(true);

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(mode === "down" && countdownInput ? Number(countdownInput) : 0);
    alertShownRef.current = false;
  };

  const handleStartCountdown = () => {
    const value = Number(countdownInput);
    if (!countdownInput || isNaN(value) || value <= 0) return;

    setMode("down");
    setSeconds(value);
    setIsRunning(true);
    alertShownRef.current = false;
  };

  const handleStartStopwatch = () => {
    setMode("up");
    setSeconds(0);
    setIsRunning(true);
    alertShownRef.current = false;
  };

  const handleSetAlert = () => {
    const value = Number(alertInput);
    if (!alertInput || isNaN(value) || value < 0) return;
    setAlertTarget(value);
    alertShownRef.current = false;
  };

  return (
    <div className="text-center counter-page">
      <SecondsCounter seconds={seconds} />

      <div className="counter-controls">
        <button className="btn-control" onClick={handlePause} disabled={!isRunning}>
          Pausar
        </button>
        <button className="btn-control" onClick={handleResume} disabled={isRunning}>
          Resumir
        </button>
        <button className="btn-control" onClick={handleReset}>
          Reiniciar
        </button>
      </div>

      <div className="counter-section">
        <h3>Cuenta regresiva</h3>
        <input
          type="number"
          placeholder="Ej: 60"
          value={countdownInput}
          onChange={(e) => setCountdownInput(e.target.value)}
          className="counter-input"
        />
        <button className="btn-control" onClick={handleStartCountdown}>
          Iniciar cuenta regresiva
        </button>
        {mode === "down" && (
          <button className="btn-control" onClick={handleStartStopwatch}>
            Volver al cronómetro
          </button>
        )}
      </div>

      <div className="counter-section">
        <h3>Alerta a tiempo específico</h3>
        <input
          type="number"
          placeholder="Ej: 10"
          value={alertInput}
          onChange={(e) => setAlertInput(e.target.value)}
          className="counter-input"
        />
        <button className="btn-control" onClick={handleSetAlert}>
          Avisarme en ese segundo
        </button>
        {alertTarget !== null && (
          <p className="alert-info">Te avisaré al llegar a {alertTarget}s</p>
        )}
      </div>
    </div>
  );
};

export default Home;