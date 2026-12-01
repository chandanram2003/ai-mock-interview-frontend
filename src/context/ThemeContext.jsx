import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export const THEMES = [
  {
    id: "dark",
    name: "Dark Mode",
    desc: "Obsidian midnight with glowing neon accents",
    icon: "moon",
  },
  {
    id: "dim",
    name: "Dim Slate",
    desc: "Eye-friendly deep navy slate with high contrast",
    icon: "cloud",
  },
  {
    id: "light",
    name: "Light Mode",
    desc: "Clean, high-contrast daytime view with crisp text",
    icon: "sun",
  },
];

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    try {
      const saved =
        localStorage.getItem("theme") ||
        localStorage.getItem("app_theme") ||
        localStorage.getItem("interview_theme");
      if (saved === "light" || saved === "dark" || saved === "dim") {
        return saved;
      }
    } catch (e) {
      // ignore
    }
    return "dark";
  });

  useEffect(() => {
    try {
      const root = document.documentElement;
      root.classList.remove("dark", "light", "dim");
      root.classList.add(theme);
      root.setAttribute("data-theme", theme);
      root.style.colorScheme = theme === "light" ? "light" : "dark";

      localStorage.setItem("theme", theme);
      localStorage.setItem("app_theme", theme);
      localStorage.setItem("interview_theme", theme);
    } catch (e) {
      // ignore
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => {
      if (prev === "dark") return "light";
      if (prev === "light") return "dim";
      return "dark";
    });
  };

  const isDark = theme === "dark" || theme === "dim";

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        isDark,
        themes: THEMES,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    return {
      theme: "dark",
      isDark: true,
      setTheme: () => {},
      toggleTheme: () => {},
      themes: THEMES,
    };
  }
  return context;
};
