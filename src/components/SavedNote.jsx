import { useEffect, useState } from 'react';

export default function SavedNote() {
  // Lazy initializer: reads localStorage ONCE when the state is created.
  const [note, setNote] = useState(() => {
    try {
      return localStorage.getItem('lab-note') ?? '';
    } catch {
      return '';
    }
  });

  // Save to localStorage every time the note changes.
  useEffect(() => {
    try {
      localStorage.setItem('lab-note', note);
    } catch (error) {
      console.error('Could not save note:', error);
    }
  }, [note]);

  // Derived value: calculated during render, NO effect needed.
  const charCount = note.length;

  return (
    <section>
      <h2>C. Saved Note</h2>
      <label>
        Saved note:
        <br />
        <textarea
          rows={4}
          cols={40}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </label>
      <p>{charCount} characters</p>
      <button onClick={() => setNote('')}>Clear saved note</button>
    </section>
  );
}
