import { useEffect, useState } from 'react';

const MAX = 3;

export default function Reminders() {
  // Load the saved array once, and make sure it really is an array.
  const [reminders, setReminders] = useState(() => {
    try {
      const saved = localStorage.getItem('lab-reminders');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [text, setText] = useState('');

  // localStorage only stores strings, so convert the array to JSON.
  useEffect(() => {
    try {
      localStorage.setItem('lab-reminders', JSON.stringify(reminders));
    } catch (error) {
      console.error('Saving reminders failed:', error);
    }
  }, [reminders]);

  // Event handler: adding happens BECAUSE the user submitted (no effect).
  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || reminders.length >= MAX) return;
    setReminders([...reminders, { id: Date.now(), text: trimmed }]);
    setText('');
  }

  function removeReminder(id) {
    setReminders(reminders.filter((r) => r.id !== id));
  }

  return (
    <section>
      <h2>
        Reminders ({reminders.length}/{MAX})
      </h2>
      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="New reminder"
        />{' '}
        <button type="submit" disabled={reminders.length >= MAX}>
          Add
        </button>
      </form>
      <ul>
        {reminders.map((r) => (
          <li key={r.id}>
            {r.text}{' '}
            <button onClick={() => removeReminder(r.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
