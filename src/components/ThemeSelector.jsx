import { useTheme } from "../context/ThemeContext";
import { FiSun, FiMoon, FiCloud } from "react-icons/fi";

export default function ThemeSelector({ compact = false }) {
  const { theme, setTheme, toggleTheme } = useTheme();

  if (compact) {
    const iconMap = {
      dark: <FiMoon className="w-4 h-4 text-indigo-400" />,
      dim: <FiCloud className="w-4 h-4 text-sky-400" />,
      light: <FiSun className="w-4 h-4 text-amber-500" />,
    };

    const titleMap = {
      dark: "Dark Mode (Click to toggle)",
      dim: "Dim Slate Mode (Click to toggle)",
      light: "Light Mode (Click to toggle)",
    };

    return (
      <button
        type="button"
        onClick={toggleTheme}
        className="flex items-center justify-center w-8 h-8 rounded-xl border border-white/10 glass-panel transition-all shadow-sm active:scale-95 hover:border-indigo-500/40"
        title={titleMap[theme] || "Toggle Theme"}
        aria-label="Toggle Theme"
      >
        {iconMap[theme] || iconMap.dark}
      </button>
    );
  }

  return (
    <div
      className="flex items-center p-0.5 rounded-xl border border-white/10 dark:border-white/10 bg-slate-900/80 shadow-sm transition-all"
      role="group"
      aria-label="Theme Selection"
    >
      <button
        type="button"
        onClick={() => setTheme("dark")}
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
          theme === "dark"
            ? "bg-indigo-600 text-white shadow-sm font-bold border border-indigo-500"
            : "text-slate-400 hover:text-slate-200"
        }`}
        title="Dark Mode (Obsidian Midnight)"
      >
        <FiMoon className={`w-3.5 h-3.5 ${theme === "dark" ? "text-indigo-200" : "text-slate-400"}`} />
        <span className="hidden sm:inline">Dark</span>
      </button>

      <button
        type="button"
        onClick={() => setTheme("dim")}
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
          theme === "dim"
            ? "bg-slate-700 text-white shadow-sm font-bold border border-slate-600"
            : "text-slate-400 hover:text-slate-200"
        }`}
        title="Dim Slate (Soft on eyes, recommended)"
      >
        <FiCloud className={`w-3.5 h-3.5 ${theme === "dim" ? "text-sky-300" : "text-slate-400"}`} />
        <span className="hidden sm:inline">Dim</span>
      </button>

      <button
        type="button"
        onClick={() => setTheme("light")}
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
          theme === "light"
            ? "bg-white text-slate-900 shadow-sm border border-slate-200 font-bold"
            : "text-slate-400 hover:text-slate-200"
        }`}
        title="Light Mode (Crisp Daytime View)"
      >
        <FiSun className={`w-3.5 h-3.5 ${theme === "light" ? "text-amber-500" : "text-slate-400"}`} />
        <span className="hidden sm:inline">Light</span>
      </button>
    </div>
  );
}
