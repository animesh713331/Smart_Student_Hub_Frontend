import { useState, useEffect } from 'react';

function usePersistentState(key, initialValue) {
  // 1. Get the initial state from localStorage or use the provided initial value.
  const [state, setState] = useState(() => {
    try {
      const storedValue = localStorage.getItem(key);
      // If a value is found in localStorage, parse it. Otherwise, use the initial value.
      return storedValue ? JSON.parse(storedValue) : initialValue;
    } catch (error) {
      // If parsing fails, return the initial value
      console.error("Error reading from localStorage", error);
      return initialValue;
    }
  });

  // 2. Use useEffect to save the state to localStorage whenever it changes.
  useEffect(() => {
    try {
      // Convert the state to a JSON string and save it.
      localStorage.setItem(key, JSON.stringify(state));
    } catch (error) {
      console.error("Error writing to localStorage", error);
    }
  }, [key, state]); // This effect runs only when 'key' or 'state' changes.

  return [state, setState];
}