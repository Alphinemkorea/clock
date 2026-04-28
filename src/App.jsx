import { useEffect, useState } from "react";
import { format } from "date-fns";
import "./App.css";

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeFormat = is24Hour
    ? "HH:mm:ss"
    : "hh:mm:ss a";

  return (
    <div className="container">
      <h1>Color Clock</h1>

      <p
        className="clock"
        style={{
          color: `hsl(${currentTime.getSeconds() * 6}, 100%, 70%)`,
        }}
      >
        {format(currentTime, timeFormat)}
      </p>

      <p className="date">
        {format(currentTime, "EEEE, MMMM do yyyy")}
      </p>

      <button onClick={() => setIs24Hour(!is24Hour)}>
        Switch to {is24Hour ? "12-hour" : "24-hour"} format
      </button>
    </div>
  );
}

export default App;