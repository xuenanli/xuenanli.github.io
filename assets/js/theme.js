// Apply the theme in the head, before the page is painted.
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

function readTheme() {
  try {
    const value = localStorage.getItem("theme");
    return value === "light" || value === "dark" ? value : null;
  } catch (error) {
    return null;
  }
}

let themePreference = readTheme();

let toggleTheme = () => {
  themePreference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(themePreference);
  try {
    localStorage.setItem("theme", themePreference);
  } catch (error) {
    // The toggle still works when the browser blocks storage.
  }
};

let setTheme = (theme) => {
  const root = document.documentElement;
  if (root.dataset.theme === theme) return;
  if (root.dataset.theme) transTheme();
  root.dataset.theme = theme;
  setHighlight(theme);
  setGiscusTheme(theme);

  // Some layouts use a stylesheet with its own dark-mode class.
  const darkClass = root.dataset.darkClass;
  if (darkClass) {
    root.classList.remove(darkClass + "-auto");
    root.classList.toggle(darkClass, theme === "dark");
  }

  for (const table of document.querySelectorAll("table")) {
    table.classList.toggle("table-dark", theme === "dark");
  }

  // Updates the background of medium-zoom overlay.
  if (typeof medium_zoom !== "undefined") {
    medium_zoom.update({
      background:
        getComputedStyle(document.documentElement).getPropertyValue(
          "--global-bg-color"
        ) + "ee", // + 'ee' for trasparency.
    });
  }
};

let setHighlight = (theme) => {
  const light = document.getElementById("highlight_theme_light");
  const dark = document.getElementById("highlight_theme_dark");
  if (light) light.media = theme === "dark" ? "none" : "";
  if (dark) dark.media = theme === "dark" ? "" : "none";
};

let setGiscusTheme = (theme) => {
  function sendMessage(message) {
    const iframe = document.querySelector("iframe.giscus-frame");
    if (!iframe) return;
    iframe.contentWindow.postMessage({ giscus: message }, "https://giscus.app");
  }

  sendMessage({
    setConfig: {
      theme: theme,
    },
  });
};

let transTheme = () => {
  document.documentElement.classList.add("transition");
  window.setTimeout(() => {
    document.documentElement.classList.remove("transition");
  }, 500);
};

// Only explicit choices are saved. Automatic mode follows device changes.
function applyTheme() {
  setTheme(themePreference || (systemTheme.matches ? "dark" : "light"));
}

function syncTheme() {
  themePreference = readTheme();
  applyTheme();
}

applyTheme();
if (systemTheme.addEventListener) {
  systemTheme.addEventListener("change", applyTheme);
} else {
  systemTheme.addListener(applyTheme);
}
window.addEventListener("storage", (event) => {
  if (event.key === "theme" || event.key === null) syncTheme();
});
window.addEventListener("pageshow", (event) => {
  if (event.persisted) syncTheme();
});
