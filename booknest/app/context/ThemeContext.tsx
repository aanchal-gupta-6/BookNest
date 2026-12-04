
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

type Theme = "light" | "dark";

type ThemeContextType = {
  theme: Theme;
  isDark: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // const [theme, setThemeState] = useState<Theme>("light");
  // const [mounted, setMounted] = useState(false);

  const [theme, setThemeState] = useState<Theme>(() => {
  if (typeof window === "undefined") return "light";

  const savedTheme = localStorage.getItem("booknest-theme");

  return savedTheme === "dark" ? "dark" : "light";
});

const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const savedTheme = localStorage.getItem("booknest-theme");

    if (savedTheme === "dark" || savedTheme === "light") {
      setThemeState(savedTheme);
    }

    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("booknest-theme", theme);
  }, [theme, mounted]);
//   useEffect(() => {
//   document.documentElement.setAttribute("data-theme", theme);
//   localStorage.setItem("booknest-theme", theme);
// }, [theme]);

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const toggleTheme = () => {
    setThemeState((current) =>
      current === "light" ? "dark" : "light"
    );
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: theme === "dark",
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
