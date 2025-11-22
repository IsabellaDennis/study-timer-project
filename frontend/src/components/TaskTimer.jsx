import React, { useEffect, useState } from "react";

export default function TaskTimer({ duration = 25, taskTitle = "" }) {
  const [secondsLeft, setSecondsLeft] = useState(duration * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    setSecondsLeft(duration * 60);
  }, [duration]);

  useEffect(() => {
    let t;
    if (isRunning && secondsLeft > 0) {
      t = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    }
    return () => clearInterval(t);
  }, [isRunning, secondsLeft]);

  const handleStartPause = () => setIsRunning((s) => !s);
  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(duration * 60);
  };

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec < 10 ? "0" + sec : sec}`;
  };

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      marginRight: 8
    }}>
      <div style={{ minWidth: 120, fontWeight: 700 }}>{formatTime(secondsLeft)}</div>

      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={handleStartPause} style={{ padding: '8px 12px', borderRadius: 10 }}>
          {isRunning ? "Pause" : "Start"}
        </button>
        <button onClick={handleReset} style={{ padding: '8px 12px', borderRadius: 10 }}>
          Reset
        </button>
      </div>
    </div>
  );
}


