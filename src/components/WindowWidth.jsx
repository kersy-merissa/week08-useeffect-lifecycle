import { useEffect, useState } from 'react';

export default function WindowWidth() {
  const [width, setWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }
    window.addEventListener('resize', handleResize);

    // Cleanup: remove the SAME function we added.
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section>
      <h2>Window Width</h2>
      <p>Window width: {width}px</p>
    </section>
  );
}
