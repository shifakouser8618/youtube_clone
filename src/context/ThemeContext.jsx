// src/context/ThemeContext.jsx
import React, { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const saved = localStorage.getItem("theme") || "light";
  const [theme, setTheme] = useState(saved);

  useEffect(() => {
    document.body.dataset.theme = theme; // you can use CSS [data-theme="dark"]
    localStorage.setItem("theme", theme);
  }, [theme]);

  function toggle() {
    setTheme(t => (t === "light" ? "dark" : "light"));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
