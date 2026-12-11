# Week 08 – Day 1: useEffect Effects Lab

Advanced Frontend Web Development · useEffect: Side Effects & Component Lifecycle

## How to run
npm install
npm run dev

## Project structure
- src/components/TitleMirror.jsx – Part B: syncs document.title with an input
- src/components/SavedNote.jsx – Part C: note saved in localStorage (+ clear button)
- src/components/LiveClock.jsx – Part D: clock using setInterval with cleanup
- src/components/EffectTimeline.jsx – shows which effects re-run (Test 5)
- src/components/WindowWidth.jsx – extension: resize listener with cleanup
- src/components/Reminders.jsx – extension: 3 reminders stored as JSON

## Part A – Identify side effects
| Example | Type | Why |
|---|---|---|
| price * quantity | Pure calculation | Only uses inputs to produce a result |
| students.filter(s => s.active) | Pure calculation | Derived data, done during render |
| Alert "Contact saved" on submit | Event handler | Happens because the user submitted |
| Copy text when a button is clicked | Event handler | One-time response to a click |
| Keep document.title equal to state | Effect | Syncs with the browser tab (external) |
| setInterval to update a clock | Effect | Browser timer that needs cleanup |

## Part E – Tests and explanations
1. Title: Typing updates the title state. After React commits the render, the
   effect with [title] runs and sets document.title. No DOM change happens
   during render, so render stays pure.
2. Note: After refreshing, the note is still there because the lazy useState
   initializer reads it from localStorage, and the effect with [note] saves
   every change.
3. Clock: Hiding the clock unmounts LiveClock, so the cleanup calls
   clearInterval. Without it, the browser timer would keep running for a
   component that no longer exists.
4. StrictMode: With StrictMode, the Console shows setup -> cleanup -> setup on
   mount (a development-only test). Without StrictMode, setup runs once.
5. Unrelated state: Clicking "Change name" re-runs only Effect A (no array).
   Effect B ([]) and Effect C ([count]) do not re-run because their
   dependencies did not change.

## Self-check answers
1. A side effect is work that changes or talks to something outside the
   component's calculation, e.g. document.title and localStorage.
2. Render must stay pure: React may render more than once or throw a render
   away, so changing the page during render is unreliable.
3. Mounting = the component appears for the first time. Re-rendering = React
   recalculates the UI of a component that is already on screen.
4. After every committed render, including the first one.
5. Once after mount (StrictMode adds an extra test cycle in development).
6. The effect keeps using the old (initial) count and does not update.
7. [name] tells React to save again whenever name changes.
8. getItem reads a saved string; setItem writes a string under a key.
9. localStorage only stores strings, so JSON.stringify turns the array into
   a string (and JSON.parse turns it back).
10. To stop the browser timer when the component unmounts, so old work
    does not keep running.
11. No. A filtered list can be calculated directly during render from
    props/state. No outside system is involved.
12. In development, StrictMode runs setup -> cleanup -> setup to check that
    the cleanup works correctly.
