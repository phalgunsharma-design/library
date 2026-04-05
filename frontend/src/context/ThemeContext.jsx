import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

const colors = [
  "#22c55e", // green
  "#ef4444", // red
  "#3b82f6", // blue
  "#a855f7", // purple
  "#f59e0b", // orange
  "#06b6d4", // cyan
];

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [bgColor, setBgColor] = useState("#f8fafc");

  // Apply theme on load
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.body.className = savedTheme;
  }, []);

  // Apply theme change
  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  // 🔥 RANDOM COLOR EVERY 2 SEC
  useEffect(() => {
    const interval = setInterval(() => {
      const random =
        colors[Math.floor(Math.random() * colors.length)];

      setBgColor(random);
      document.documentElement.style.setProperty("--bg", random);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
