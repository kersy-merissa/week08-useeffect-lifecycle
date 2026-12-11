import { useEffect, useState } from 'react';

export default function EffectTimeline() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('Sam');

  // A: no array -> runs after EVERY render
  useEffect(() => console.log('A: every render'));

  // B: empty array -> runs only on mount
  useEffect(() => console.log('B: on mount'), []);

  // C: [count] -> runs on mount and when count changes
  useEffect(() => console.log('C: count changed', count), [count]);

  return (
    <section>
      <h2>Effect Timeline (open the Console)</h2>
      <p>
        count = {count}, name = {name}
      </p>
      <button onClick={() => setCount((c) => c + 1)}>Increase count</button>{' '}
      <button onClick={() => setName(name === 'Sam' ? 'Jo' : 'Sam')}>
        Change name
      </button>
    </section>
  );
}
