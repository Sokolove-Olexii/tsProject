import { useState, useEffect } from "react";

export const useTheme = () => {
  const [theme, setTheme] = useState(
    localStorage.getItem("app-theme") === "dark" ? "dark" : "light",
  );

  useEffect(() => {
    localStorage.setItem("app-theme", theme);

    document.documentElement.classList.toggle("dark-theme", theme === "dark");
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return { theme, toggleTheme };
};
