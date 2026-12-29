// Botão "Copiar" nos blocos de código do conteúdo. Incluído por inject/body.html só nas
// páginas com código; os textos vêm do i18n, nos atributos data- da tag <script>.
// Sem JavaScript ou sem área de transferência, o botão não existe.
(function () {
  var script = document.currentScript;
  if (!script || !navigator.clipboard || !navigator.clipboard.writeText) return;
  var COPY = script.dataset.copy;
  var COPIED = script.dataset.copied;
  var buttons = [];

  // Uma região só, fora dos botões: o leitor de tela anuncia a cópia sem mudar o foco.
  var status = document.createElement("div");
  status.className = "code-copy-status";
  status.setAttribute("role", "status");

  document.querySelectorAll(".markdown pre:has(> code)").forEach(function (pre) {
    var code = pre.querySelector("code");
    // O contêiner não rola: o botão fica no lugar quando o código rola para os lados.
    var box = document.createElement("div");
    box.className = "code-block";
    pre.replaceWith(box);

    var button = document.createElement("button");
    button.type = "button";
    button.className = "code-copy";
    button.textContent = COPY;
    box.append(pre, button);
    buttons.push(button);

    var timer;
    button.addEventListener("click", function () {
      navigator.clipboard.writeText(code.textContent).then(function () {
        button.textContent = COPIED;
        status.textContent = COPIED;
        clearTimeout(timer);
        timer = setTimeout(function () {
          button.textContent = COPY;
          status.textContent = "";
        }, 2000);
      }, function () {
        // O navegador negou o acesso: o botão não teria como funcionar.
        buttons.forEach(function (b) { b.remove(); });
      });
    });
  });

  if (buttons.length) (document.querySelector("main") || document.body).append(status);
})();
