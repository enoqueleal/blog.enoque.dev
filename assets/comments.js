// Comentários com Giscus (layouts/_partials/docs/comments.html).
// O script do Giscus é inserido por aqui para já abrir no tema escolhido no blog e
// acompanhar o seletor de tema (data-theme em <html>).
(function () {
  var box = document.querySelector(".giscus[data-repo-id]");
  if (!box) return;
  var root = document.documentElement;
  var ORIGIN = "https://giscus.app";

  function theme() {
    var current = root.getAttribute("data-theme");
    return current === "light" || current === "dark" ? current : "preferred_color_scheme";
  }

  var script = document.createElement("script");
  var config = {
    repo: box.dataset.repo,
    repoId: box.dataset.repoId,
    category: box.dataset.category,
    categoryId: box.dataset.categoryId,
    mapping: "specific",
    term: box.dataset.term,
    strict: "1",
    reactionsEnabled: "1",
    emitMetadata: "0",
    inputPosition: "top",
    theme: theme(),
    lang: box.dataset.lang,
    loading: "lazy"
  };
  Object.keys(config).forEach(function (key) { script.dataset[key] = config[key]; });
  script.src = ORIGIN + "/client.js";
  script.crossOrigin = "anonymous";
  script.async = true;
  box.appendChild(script);

  function syncTheme() {
    var frame = document.querySelector("iframe.giscus-frame");
    if (frame && frame.contentWindow) {
      frame.contentWindow.postMessage({ giscus: { setConfig: { theme: theme() } } }, ORIGIN);
    }
  }
  new MutationObserver(syncTheme).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
})();
