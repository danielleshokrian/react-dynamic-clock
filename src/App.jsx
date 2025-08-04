import { useState, useEffect } from 'react'
import './index.css';
import './App.css'

import { format } from 'date-fns';


function App() {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update the time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock-container">
      <p className="clock">{format(currentTime, 'PPpp')}</p>
    </div>
  );
}

export default App;
