export type Theme = "dark" | "light";

export const themeStorageKey = "cyberguard-theme";

// Apply the stored palette before the first paint.
export const initializeTheme = `try {
  if (localStorage.getItem(${JSON.stringify(themeStorageKey)}) === "light") {
    document.documentElement.dataset.theme = "light";
  }
} catch {}`;
