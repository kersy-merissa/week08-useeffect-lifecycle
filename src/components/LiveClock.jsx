import { useEffect, useState } from 'react';

export default function LiveClock() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    console.log('Clock setup: interval started');
    const id = setInterval(() => setTime(new Date()), 1000);

    // Cleanup: stop the browser timer when the clock disappears.
    return () => {
      clearInterval(id);
      console.log('Clock cleanup: interval stopped');
    };
  }, []); // start once on mount, stop on unmount

  return <p>Time: {time.toLocaleTimeString()}</p>;
}
