import { useState } from 'react';
import TitleMirror from './components/TitleMirror';
import SavedNote from './components/SavedNote';
import LiveClock from './components/LiveClock';
import EffectTimeline from './components/EffectTimeline';
import WindowWidth from './components/WindowWidth';
import Reminders from './components/Reminders';

export default function App() {
  const [showClock, setShowClock] = useState(true);

  return (
    <main style={{ maxWidth: 640, margin: '30px auto' }}>
      <h1>Effects Lab</h1>
      <p>Examples of syncing React state with the browser.</p>

      <TitleMirror />
      <hr />

      <SavedNote />
      <hr />

      <section>
        <h2>D. Live Clock</h2>
        <button onClick={() => setShowClock((v) => !v)}>
          {showClock ? 'Hide clock' : 'Show clock'}
        </button>
        {showClock && <LiveClock />}
      </section>
      <hr />

      <EffectTimeline />
      <hr />

      <WindowWidth />
      <hr />

      <Reminders />
    </main>
  );
}
