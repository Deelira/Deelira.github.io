/* Loading central de marca — Alisson Lira
   Uso (uma linha, logo no inicio do body ou do head):
   <script src="https://alissonlira.com.br/loading.js" data-tema="auto" data-frase="Desenvolvido por Alisson Lira"></script>
   data-tema: auto (padrao) | claro | escuro
     auto le html[data-tema] da pagina (dark/light/claro/escuro) e,
     se nao existir, prefers-color-scheme do aparelho.
   Opcionais: data-marca, data-subtitulo, data-frase,
              data-variante="elegante" (serifada dourada, ex.: Casare).
   Minimo ~1,6s visivel, some ate ~2,2s. Se este arquivo falhar,
   a pagina abre normal: nada aqui trava o sistema. */
(function () {
  try {
    if (document.getElementById("al-loading-marca")) return;
    var script = document.currentScript;
    var dados = (script && script.dataset) || {};

    function temaEscuro() {
      var pedido = (dados.tema || "auto").toLowerCase();
      if (pedido === "escuro" || pedido === "dark") return true;
      if (pedido === "claro" || pedido === "light") return false;
      var daPagina = (document.documentElement.getAttribute("data-tema") || "").toLowerCase();
      if (daPagina === "dark" || daPagina === "escuro") return true;
      if (daPagina === "light" || daPagina === "claro") return false;
      return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    }

    var escuro = temaEscuro();
    var elegante = (dados.variante || "").toLowerCase() === "elegante";
    var marca = dados.marca || "ALISSON LIRA";
    var subtitulo = dados.subtitulo !== undefined ? dados.subtitulo : "SISTEMAS E DESIGN";
    var frase = dados.frase !== undefined ? dados.frase : "Desenvolvido por Alisson Lira";

    var cores = elegante
      ? { fundo: "#faf7f1", nome: "#44513c", sub: "#8a7a5c", frase: "#8a7a5c", anel: "#b08a3e", anelFraco: "rgba(176,138,62,.2)" }
      : escuro
        ? { fundo: "#100e0c", nome: "#f2ead9", sub: "#c9a45c", frase: "#b3a88f", anel: "#ff6a26", anelFraco: "rgba(255,106,38,.18)" }
        : { fundo: "#faf8f4", nome: "#111111", sub: "#71695d", frase: "#71695d", anel: "#ff6a26", anelFraco: "rgba(255,106,38,.18)" };

    var estilo = document.createElement("style");
    estilo.textContent =
      "#al-loading-marca{position:fixed;inset:0;z-index:99999;background:" + cores.fundo +
      ";display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;" +
      "text-align:center;padding:24px;transition:opacity .35s ease,visibility .35s ease;" +
      "font-family:system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif}" +
      "#al-loading-marca.al-saiu{opacity:0;visibility:hidden;pointer-events:none}" +
      "#al-loading-marca .al-nome{color:" + cores.nome + ";line-height:1.1;" +
      (elegante
        ? "font-family:'Cormorant Garamond',Georgia,serif;font-weight:500;font-size:clamp(52px,10vw,76px);letter-spacing:.01em}"
        : "font-weight:800;font-size:clamp(26px,6vw,40px);letter-spacing:.08em}") +
      "#al-loading-marca .al-sub{color:" + cores.sub + ";font-size:11px;font-weight:600;" +
      (subtitulo.length > 20 ? "letter-spacing:.14em;text-indent:.14em}" : "letter-spacing:.38em;text-indent:.38em}") +
      "#al-loading-marca .al-anel{width:44px;height:44px;margin-top:10px;border-radius:50%;" +
      "border:3px solid " + cores.anelFraco + ";border-top-color:" + cores.anel +
      ";animation:al-girar .8s linear infinite}" +
      "#al-loading-marca .al-frase{color:" + cores.frase + ";" +
      (elegante
        ? "font-size:11px;font-weight:600;letter-spacing:.32em;text-indent:.32em;text-transform:uppercase}"
        : "font-size:13px;letter-spacing:.04em}") +
      "@keyframes al-girar{to{transform:rotate(360deg)}}" +
      "@media(prefers-reduced-motion:reduce){#al-loading-marca .al-anel{animation:none}#al-loading-marca{transition:none}}";

    var caixa = document.createElement("div");
    caixa.id = "al-loading-marca";
    caixa.setAttribute("role", "status");
    caixa.setAttribute("aria-label", frase || "Carregando");

    function linha(classe, texto) {
      if (!texto) return;
      var el = document.createElement("div");
      el.className = classe;
      el.textContent = texto;
      caixa.appendChild(el);
    }
    var nome = document.createElement("div");
    nome.className = "al-nome";
    if (marca.slice(-1) === ".") {
      nome.textContent = marca.slice(0, -1);
      var ponto = document.createElement("span");
      ponto.textContent = ".";
      ponto.style.color = cores.anel;
      nome.appendChild(ponto);
    } else {
      nome.textContent = marca;
    }
    caixa.appendChild(nome);
    linha("al-sub", subtitulo);
    var anel = document.createElement("div");
    anel.className = "al-anel";
    anel.setAttribute("aria-hidden", "true");
    caixa.appendChild(anel);
    linha("al-frase", frase);

    var destino = document.body || document.documentElement;
    destino.appendChild(estilo);
    destino.appendChild(caixa);

    var saiu = false;
    function sair() {
      if (saiu) return;
      saiu = true;
      caixa.classList.add("al-saiu");
      setTimeout(function () {
        if (caixa.parentNode) caixa.parentNode.removeChild(caixa);
        if (estilo.parentNode) estilo.parentNode.removeChild(estilo);
      }, 400);
    }
    /* Minimo ~1,6s visivel; failsafe duro remove ate ~2,2s. */
    setTimeout(sair, 1600);
    setTimeout(function () {
      sair();
      if (caixa.parentNode) caixa.parentNode.removeChild(caixa);
    }, 2200);
  } catch (e) { /* loading nunca pode quebrar a pagina */ }
})();
