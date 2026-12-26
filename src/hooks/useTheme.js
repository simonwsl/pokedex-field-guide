
// Session 49 - LocalStorage
// Session 50 - Custom hooks
// Light and dark mode

import { useState, useEffect } from "react";

const STORAGE_KEY = "pokedex.theme.v1";

function loadTheme() {

    try {

        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved === "light" || saved === "dark") {

            return saved;
        }

    } catch {
        // Use system preference if storage is unavailable
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function useTheme() {

    const [theme, setTheme] = useState(loadTheme);

    useEffect(() => {

        document.documentElement.classList.toggle("dark", theme === "dark");

        try {

            localStorage.setItem(STORAGE_KEY, theme);

        } catch (error) {

            console.error("Could not save theme:", error);
        }

    }, [theme]);

    function toggleTheme() {

        setTheme(previous => previous === "light" ? "dark" : "light");
    }

    return {
        theme,
        toggleTheme
    };
}

// This hook handles 3 requirements:
// 1. defaults to the user's operating system preference on first visit
// 2. allows switching between light and dark mode
// 3. remembers the selected theme after refreshing