import { createContext, useContext, useEffect, useMemo } from "react";
import { useLocalStorage } from "@/hooks/use-storage";

type Theme = "dark" | "light" | "system";

type ColorScheme = {
  color: string;
};

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

type ThemeProviderState = {
  colorScheme: ColorScheme;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  setColorScheme: (colorScheme: ColorScheme) => void;
};

export const defaultColorScheme: ColorScheme = {
  color: "#82b1ff",
};

const initialState: ThemeProviderState = {
  colorScheme: defaultColorScheme,
  theme: "system",
  setTheme: () => null,
  setColorScheme: () => null,
};

const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

function hexToOklchHue(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0;
  if (max !== min) {
    const d = max - min;
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) * 60; break;
      case g: h = ((b - r) / d + 2) * 60; break;
      case b: h = ((r - g) / d + 4) * 60; break;
    }
  }
  return Math.round(h);
}

function applyColorScheme(color: string): void {
  const root = document.documentElement;
  const h = hexToOklchHue(color);
  const vars: Record<string, string> = {
    "--color-primary": `oklch(49% 0.2 ${h})`,
    "--color-on-primary": "oklch(100% 0 0)",
    "--color-primary-container": `oklch(90% 0.1 ${h})`,
    "--color-on-primary-container": `oklch(20% 0.12 ${h})`,
    "--color-secondary": `oklch(49% 0.07 ${h})`,
    "--color-on-secondary": "oklch(100% 0 0)",
    "--color-secondary-container": `oklch(90% 0.05 ${h})`,
    "--color-on-secondary-container": `oklch(25% 0.05 ${h})`,
    "--color-inverse-primary": `oklch(80% 0.1 ${h})`,
    "--color-primary-fixed": `oklch(90% 0.1 ${h})`,
  };
  for (const [k, v] of Object.entries(vars)) root.style.setProperty(k, v);
}

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "theme",
  ...props
}: ThemeProviderProps) {
  const [colorScheme, setColorScheme] = useLocalStorage<ColorScheme>("colorScheme", defaultColorScheme);
  const [theme, setTheme] = useLocalStorage<Theme>(storageKey, defaultTheme);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    if (theme === "system") {
      root.classList.add(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      return;
    }
    root.classList.add(theme);
  }, [theme]);

  useEffect(() => {
    if (colorScheme.color) applyColorScheme(colorScheme.color);
  }, [colorScheme.color]);

  const value = useMemo(
    () => ({ theme, setTheme, colorScheme, setColorScheme }),
    [theme, setTheme, colorScheme, setColorScheme],
  );

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);
  if (context === undefined) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
};
