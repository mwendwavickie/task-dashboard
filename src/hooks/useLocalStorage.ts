import { useState, useEffect} from 'react';

// A custom hook to manage state synchronized with localStorage
export function useLocalStorage<T> (key: string, initial: T) {
    // Initialize state with value from localStorage or the initial value
    const [value, setValue] = useState<T>(()=> {
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : initial;
    });
// Update localStorage whenever the key or value changes
    useEffect(()=> {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue] as const;
}