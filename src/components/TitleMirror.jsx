import { useEffect, useState } from 'react';

export default function TitleMirror() {
  const [title, setTitle] = useState('');

  // Sync the browser tab title (outside React) with our state.
  useEffect(() => {
    document.title = title.trim() || 'Effects Lab';
    console.log('TitleMirror effect ran, title =', title);
  }, [title]); // re-run only when title changes

  return (
    <section>
      <h2>B. Title Mirror</h2>
      <label>
        Tab title:{' '}
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Type something..."
        />
      </label>
    </section>
  );
}
