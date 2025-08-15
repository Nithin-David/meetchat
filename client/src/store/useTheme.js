import { create } from "zustand";

const useThemeStore = create((set) => ({
  theme: localStorage.getItem("meetchat-theme") || "forest", // default
  setTheme: (theme) => {
    localStorage.setItem("meetchat-theme", theme);
    set({ theme });
  }
}));

export default useThemeStore;
