import { ref } from "vue";

export type ThemeChoice = "light" | "dark" | "system";

const KEY = "theme";
const darkDevice = matchMedia("(prefers-color-scheme: dark)");

function saved(): ThemeChoice {
  const value = localStorage.getItem(KEY);
  return value === "light" || value === "dark" ? value : "system";
}

/** What the person chose. index.html sets the first colors before Vue loads. */
export const theme = ref(saved());

function paint() {
  const dark = theme.value === "dark" || (theme.value === "system" && darkDevice.matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}

export function setTheme(choice: ThemeChoice) {
  theme.value = choice;
  if (choice === "system") localStorage.removeItem(KEY);
  else localStorage.setItem(KEY, choice);
  paint();
}

darkDevice.addEventListener("change", paint);
