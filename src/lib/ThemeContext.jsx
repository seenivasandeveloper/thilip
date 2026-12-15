import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "thilip-apple-theme";
const MODES = ["keynote", "dark", "light"];

const ThemeContext = createContext({
  themeMode: "keynote",
  setThemeMode: () => {},
  cycleTheme: () => {}
});

export function ThemeProvider({ children }) {
  const [themeMode, setThemeMode] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return MODES.includes(saved) ? saved : "keynote";
    } catch {
      return "keynote";
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, themeMode);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    document.documentElement.dataset.appleTheme = themeMode;
  }, [themeMode]);

  const value = useMemo(
    () => ({
      themeMode,
      setThemeMode,
      cycleTheme: () =>
        setThemeMode((prev) => MODES[(MODES.indexOf(prev) + 1) % MODES.length])
    }),
    [themeMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeMode() {
  return useContext(ThemeContext);
}

/**
 * Resolves whether a section should render in Apple Pro Dark or Developer Light.
 * In "keynote" mode, each section honors its alternating defaultTone.
 */
export function useSectionDark(defaultTone = "light") {
  const { themeMode } = useThemeMode();
  if (themeMode === "dark") return true;
  if (themeMode === "light") return false;
  return defaultTone === "dark";
}
