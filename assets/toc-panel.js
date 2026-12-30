// Painel de tags e sumário no celular (botão da direita do cabeçalho). O tema abre e fecha com o
// checkbox #toc-control, sem JavaScript; aqui ficam as outras formas de fechar: tocar fora,
// escolher um item, abrir o menu lateral, Esc e voltar para a página pelo histórico.
(function () {
  var toggle = document.getElementById("toc-control");
  var panel = document.querySelector(".book-toc");
  if (!toggle || !panel) return;
  var mobile = window.matchMedia("(max-width: 56rem)");

  function close() { toggle.checked = false; }
  function isOpen() { return toggle.checked && mobile.matches; }

  // Fase de captura: decide antes que o toque chegue ao que está embaixo do painel.
  document.addEventListener("click", function (event) {
    if (!isOpen()) return;
    var target = event.target;
    if (target === toggle || target.closest('label[for="toc-control"]')) return;
    if (panel.contains(target)) {
      if (target.closest("a[href]")) close();
      return;
    }
    close();
    // O botão do menu lateral funciona no mesmo toque; o resto só fecha o painel.
    if (target.id === "menu-control" || target.closest('label[for="menu-control"]')) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || !isOpen()) return;
    close();
    toggle.focus();
  });

  // Ao voltar pelo histórico, o navegador pode trazer a página com o painel aberto.
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) close();
  });
})();
