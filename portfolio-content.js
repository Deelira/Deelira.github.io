/* Conteúdo editável do portfólio.
   O HTML já nasce completo como fallback. Este script só troca o que foi
   publicado no painel; se rede/banco falhar, nada some da página. */
(function () {
  "use strict";
  var SB_URL = "https://xlwtwfnfkpsuktjhlraf.supabase.co";
  var SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhsd3R3Zm5ma3BzdWt0amhscmFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyMDQzNzYsImV4cCI6MjExMjc4MDM3Nn0.DLoYZyDZ_XPxQNxi18AHWFb4iXtd4M3XQC3ZCZlpp-Q";
  var CACHE_KEY = "portfolio-conteudo-publicado-v1";
  var CACHE_MS = 5 * 60 * 1000;

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function list(value) { return Array.isArray(value) ? value : []; }
  function visibleSorted(items) {
    return list(items).filter(function (i) { return i && i.visible !== false; })
      .sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
  }
  function setText(selector, value) {
    var el = document.querySelector(selector);
    if (el && value != null && String(value).trim()) el.textContent = value;
  }
  function money(value) {
    return (Number(value) || 0).toLocaleString("pt-BR", { maximumFractionDigits: 0 });
  }
  function safeHref(href, fallback) {
    href = String(href || "").trim();
    return /^(https?:\/\/|mailto:|tel:|#|\/)/i.test(href) ? href : (fallback || "#contato");
  }
  function publicImage(path) {
    if (!path) return "";
    if (/^(https?:|blob:|data:)/i.test(path)) return path;
    return SB_URL + "/storage/v1/object/public/portfolio-public/" +
      String(path).split("/").map(encodeURIComponent).join("/");
  }

  function applySections(content) {
    var main = document.querySelector("main#topo");
    if (!main) return;
    var sections = visibleSorted(content.sections);
    if (!sections.length) return;
    var known = {};
    sections.forEach(function (item) { known[item.id] = item; });
    list(content.sections).forEach(function (item) {
      var section = document.getElementById(item.id);
      if (section) section.hidden = item.visible === false;
    });
    sections.forEach(function (item, index) {
      var section = document.getElementById(item.id);
      if (!section) return;
      main.appendChild(section);
      var num = section.querySelector(".sec-head .num");
      if (num) num.textContent = String(index + 1).padStart(2, "0");
    });
    var nav = document.querySelector("header nav");
    if (nav) {
      var games = nav.querySelector('a[href="/jogos/"]');
      sections.forEach(function (item) {
        var link = nav.querySelector('a[href="#' + item.id + '"]');
        if (!link) return;
        link.hidden = false;
        if (item.id === "sistemas") {
          link.innerHTML = '<span class="live-dot" aria-hidden="true"></span>' + esc(item.label || "Sistemas para testar");
        } else {
          link.textContent = item.label || item.id;
        }
        if (games && (item.id === "projetos" || item.id === "sistemas" || item.id === "nichos")) {
          nav.insertBefore(link, games);
        } else {
          nav.appendChild(link);
        }
      });
      list(content.sections).forEach(function (item) {
        if (item.visible === false) {
          var link = nav.querySelector('a[href="#' + item.id + '"]');
          if (link) link.hidden = true;
        }
      });
    }
  }

  function applyHero(content) {
    var hero = content.hero || {};
    setText(".hero .status", hero.status ? "● " + hero.status.replace(/^●\s*/, "") : "");
    setText(".hero h1", hero.title);
    setText(".hero .lead", hero.lead);
    var buttons = document.querySelectorAll(".hero .cta-row .btn");
    if (buttons[0] && hero.primaryLabel) {
      buttons[0].textContent = hero.primaryLabel;
      buttons[0].href = safeHref(hero.primaryHref, "#contato");
    }
    if (buttons[1] && hero.secondaryLabel) {
      buttons[1].textContent = hero.secondaryLabel;
      buttons[1].href = safeHref(hero.secondaryHref, "#projetos");
    }
    setText(".hero-systems .hs-badge", hero.systemsBadge);
    setText(".hero-systems h2", hero.systemsTitle);
    setText(".hero-systems p", hero.systemsText);
    setText(".hero-systems .btn", hero.systemsButton);
    setText(".hero-meta", hero.meta);
    if (hero.marquee) {
      var track = document.getElementById("marqueeTrack");
      if (track) track.innerHTML = "<span>" + esc(hero.marquee) + " </span><span>" + esc(hero.marquee) + " </span>";
    }
  }

  function applyHeadings(content) {
    Object.keys(content.headings || {}).forEach(function (id) {
      var section = document.getElementById(id);
      var data = content.headings[id] || {};
      if (!section) return;
      var h2 = section.querySelector(".sec-head h2");
      var p = section.querySelector(".sec-head p");
      var label = section.querySelector(".wip-label");
      if (h2 && data.title) {
        if (id === "sistemas") {
          h2.innerHTML = esc(data.title.replace(/\s*Teste agora\s*$/i, "")) +
            ' <span class="teste-agora"><span class="live-dot" aria-hidden="true"></span> Teste agora</span>';
        } else h2.textContent = data.title;
      }
      if (p && data.intro) p.textContent = data.intro;
      if (label && data.label) label.textContent = data.label;
    });
  }

  function identityCard(identity) {
    var pages = list(identity.pages);
    var cover = pages[Math.min(identity.cover_index || 0, Math.max(0, pages.length - 1))] || {};
    var coverUrl = publicImage(cover.thumbPath || cover.path || cover.url);
    var palette = list(identity.palette).slice(0, 8);
    var article = document.createElement("article");
    article.className = "project wide case-dynamic";
    article.dataset.identityId = identity.id || identity.slug || "";
    article.innerHTML =
      '<div class="case-grid">' +
        '<div class="case-media">' +
          '<figure><img class="case-main" alt="' + esc(identity.name) + '" loading="lazy" decoding="async"></figure>' +
          '<div class="thumbs" role="group" aria-label="Peças do projeto ' + esc(identity.name) + '"></div>' +
        '</div>' +
        '<div class="case-body">' +
          '<span class="kind">' + esc(identity.category || "Identidade visual") + '</span>' +
          '<h3>' + esc(identity.name) + '</h3>' +
          (identity.slogan ? '<p class="slogan">' + esc(identity.slogan) + '</p>' : '') +
          (identity.description ? '<p>' + esc(identity.description) + '</p>' : '') +
          (palette.length ? '<div><span class="detail-label">Paleta de cores</span><div class="palette">' +
            palette.map(function (color) {
              return '<span class="swatch"><i style="background:' + esc(color.hex) + '"></i>' +
                (color.name ? '<span class="sw-name">' + esc(color.name) + '</span>' : '') +
                '<span class="sw-hex">' + esc(color.hex) + '</span></span>';
            }).join("") + '</div></div>' : '') +
          (identity.typography ? '<div><span class="detail-label">Tipografia</span><span class="typeface">' +
            esc(identity.typography) + '</span></div>' : '') +
          (list(identity.tags).length ? '<div><span class="detail-label">O que foi entregue</span><div class="tags">' +
            list(identity.tags).map(function (tag) { return '<span class="tag">' + esc(tag) + '</span>'; }).join("") +
            '</div></div>' : '') +
        '</div>' +
      '</div>';
    var main = article.querySelector(".case-main");
    var thumbs = article.querySelector(".thumbs");
    pages.forEach(function (page, index) {
      var full = publicImage(page.path || page.url);
      var thumb = publicImage(page.thumbPath || page.path || page.url);
      var button = document.createElement("button");
      button.type = "button";
      button.className = "thumb";
      button.dataset.src = full;
      button.dataset.alt = identity.name + " — página " + (index + 1);
      button.setAttribute("aria-pressed", index === (identity.cover_index || 0) ? "true" : "false");
      button.style.aspectRatio = (page.width || 4) + " / " + (page.height || 5);
      button.innerHTML = '<img alt="" loading="lazy" decoding="async">';
      button.querySelector("img").src = thumb;
      button.addEventListener("click", function () {
        main.src = full;
        main.alt = button.dataset.alt;
        thumbs.querySelectorAll(".thumb").forEach(function (t) {
          t.setAttribute("aria-pressed", t === button ? "true" : "false");
        });
        article.dispatchEvent(new CustomEvent("identity-page-change", { bubbles: true }));
      });
      thumbs.appendChild(button);
    });
    if (coverUrl) {
      main.src = publicImage(cover.path || cover.url || cover.thumbPath);
      main.width = cover.width || 1080;
      main.height = cover.height || 1350;
      article.querySelector(".case-media figure").style.aspectRatio =
        (cover.width || 4) + " / " + (cover.height || 5);
    }
    return article;
  }

  function wireIdentity(article) {
    if (!article || article.dataset.identityWired) return;
    article.dataset.identityWired = "1";
    var grid = document.querySelector("#projetos .projects");
    var modal = document.getElementById("identityModal");
    var slot = document.getElementById("identitySlot");
    if (!grid || !modal || !slot) return;
    var nameEl = article.querySelector(".case-body h3");
    var name = nameEl ? nameEl.textContent.trim() : "Identidade visual";
    var summary = document.createElement("div");
    summary.className = "identity-summary";
    var palette = Array.prototype.slice.call(article.querySelectorAll(".palette .swatch i"))
      .map(function (dot) { return '<i style="background:' + esc(dot.style.background) + '"></i>'; }).join("");
    summary.innerHTML =
      '<div class="identity-summary-text"><h3>' + esc(name.split(" — ")[0]) + '</h3>' +
      '<div class="identity-mini-palette" aria-hidden="true">' + palette + '</div></div>' +
      '<button type="button" class="identity-open" aria-haspopup="dialog" aria-expanded="false" ' +
      'aria-controls="identityModal" aria-label="Ver identidade visual de ' + esc(name) + '">Ver identidade ↗</button>';
    article.appendChild(summary);
    var button = summary.querySelector(".identity-open");
    var placeholder = null;

    function counter() {
      var thumbs = article.querySelectorAll(".thumb");
      var current = Array.prototype.findIndex.call(thumbs, function (t) {
        return t.getAttribute("aria-pressed") === "true";
      });
      var el = document.getElementById("identityCounter");
      if (el) el.textContent = thumbs.length ? (current + 1) + " / " + thumbs.length : "";
    }
    function pass(delta) {
      var thumbs = article.querySelectorAll(".thumb");
      if (!thumbs.length) return;
      var current = Array.prototype.findIndex.call(thumbs, function (t) {
        return t.getAttribute("aria-pressed") === "true";
      });
      thumbs[(current + delta + thumbs.length) % thumbs.length].click();
      counter();
    }
    function close() {
      if (!placeholder) return;
      article.classList.remove("in-identity-modal");
      placeholder.parentNode.insertBefore(article, placeholder);
      placeholder.remove(); placeholder = null;
      modal.hidden = true;
      document.body.classList.remove("modal-open");
      button.setAttribute("aria-expanded", "false");
      button.focus();
      document.removeEventListener("keydown", onKey, true);
    }
    function onKey(event) {
      if (modal.hidden) return;
      if (event.key === "Escape") { event.preventDefault(); close(); }
      else if (event.key === "ArrowLeft") pass(-1);
      else if (event.key === "ArrowRight") pass(1);
    }
    function open() {
      if (placeholder || !modal.hidden) return;
      placeholder = document.createComment("case-identidade-dinamica");
      article.parentNode.insertBefore(placeholder, article);
      slot.appendChild(article);
      article.classList.add("in-identity-modal");
      document.getElementById("identityModalTitle").textContent = name;
      button.setAttribute("aria-expanded", "true");
      modal.hidden = false;
      document.body.classList.add("modal-open");
      modal.querySelector(".identity-panel").scrollTop = 0;
      counter();
      document.getElementById("identityClose").focus();
      document.addEventListener("keydown", onKey, true);
      modal.querySelector("[data-identity-close]").onclick = close;
      document.getElementById("identityClose").onclick = close;
      document.getElementById("identityPrev").onclick = function () { pass(-1); };
      document.getElementById("identityNext").onclick = function () { pass(1); };
    }
    article.addEventListener("click", function (event) {
      if (!placeholder && !event.target.closest(".thumb")) open();
    });
    article.addEventListener("identity-page-change", counter);
    var startX = null;
    var figure = article.querySelector(".case-media figure");
    if (figure) {
      figure.addEventListener("touchstart", function (e) { startX = e.changedTouches[0].clientX; }, { passive: true });
      figure.addEventListener("touchend", function (e) {
        if (startX === null || !placeholder) return;
        var dx = e.changedTouches[0].clientX - startX;
        startX = null;
        if (Math.abs(dx) > 48) pass(dx < 0 ? 1 : -1);
      }, { passive: true });
    }
  }

  function applyIdentities(identities) {
    if (!Array.isArray(identities) || !identities.length) return;
    var grid = document.querySelector("#projetos .projects");
    if (!grid) return;
    var cta = grid.querySelector(".cta-card");
    var legacy = {
      cafe: grid.querySelector(".case-cafe"),
      ana: grid.querySelector(".case-ana"),
    };
    var usedLegacy = {};
    identities.forEach(function (identity) {
      var article = null;
      if (identity.legacy_key && legacy[identity.legacy_key] && !list(identity.pages).length) {
        article = legacy[identity.legacy_key];
        usedLegacy[identity.legacy_key] = true;
        var title = article.querySelector(".case-body h3");
        var kind = article.querySelector(".case-body .kind");
        var summaryTitle = article.querySelector(".identity-summary h3");
        if (title && identity.name) title.textContent = identity.name;
        if (summaryTitle && identity.name) summaryTitle.textContent = identity.name.split(" — ")[0];
        if (kind && identity.category) kind.textContent = identity.category;
      } else {
        article = identityCard(identity);
        wireIdentity(article);
      }
      if (cta) grid.insertBefore(article, cta);
      else grid.appendChild(article);
    });
    Object.keys(legacy).forEach(function (key) {
      if (legacy[key] && !usedLegacy[key]) legacy[key].hidden = true;
    });
    grid.classList.add("identity-compact");
  }

  function applySystems(content) {
    var grid = document.querySelector("#sistemas .wip-grid");
    var systems = visibleSorted(content.systems).map(function (system) {
      var copy = Object.assign({}, system);
      if (/jobs/i.test(copy.name || "")) {
        copy.name = "Jobs Fotografia — Live Fotos";
        copy.featured = true;
        copy.badge = "★ Em destaque — em uso real";
        copy.imageUrl = "/jobs-live-fotos-prova.jpg";
        copy.url = "https://jobs-fotografias.alissonlira.com.br/evento.html?codigo=LETICIATHIAGO";
      } else if (/bugarena/i.test(copy.name || "")) {
        copy.featured = false;
        copy.badge = "● Teste agora";
      }
      return copy;
    }).sort(function (a, b) {
      return (/jobs/i.test(b.name || "") ? 1 : 0) - (/jobs/i.test(a.name || "") ? 1 : 0);
    });
    if (!grid || !systems.length) return;
    var oldImages = {};
    grid.querySelectorAll(".wip-card").forEach(function (card) {
      var name = card.querySelector("h3");
      var img = card.querySelector("figure img");
      if (name && img) oldImages[name.textContent.trim()] = img.getAttribute("src");
    });
    grid.innerHTML = systems.map(function (system) {
      var image = system.imageUrl || oldImages[system.name] || "";
      return '<article class="wip-card' + (system.featured ? " wip-featured" : "") + '">' +
        '<figure>' + (image ? '<img src="' + esc(image) + '" alt="' + esc(system.imageAlt || system.name) + '" loading="lazy" decoding="async">' : '') +
        (system.badge ? '<span class="wip-badge">' + esc(system.badge) + '</span>' : '') + '</figure>' +
        '<div class="body"><h3>' + esc(system.name) + '</h3><p>' + esc(system.description) + '</p>' +
        (list(system.tags).length ? '<div class="tags">' + list(system.tags).map(function (tag) {
          return '<span class="tag">' + esc(tag) + '</span>';
        }).join("") + '</div>' : '') +
        '<button type="button" class="wip-test" data-sys-name="' + esc(system.name) +
        '" data-sys-url="' + esc(safeHref(system.url, "#contato")) + '"' +
        (system.status ? ' data-sys-status="' + esc(system.status) + '"' : '') +
        ' aria-haspopup="dialog">' + esc(system.buttonLabel || "Testar o sistema ↗") + '</button>' +
        '</div></article>';
    }).join("");
    grid.querySelectorAll(".wip-test").forEach(function (button) {
      button.addEventListener("click", function () {
        var modal = document.getElementById("sysModal");
        var frame = document.getElementById("sysFrame");
        if (!modal || !frame) { window.open(button.dataset.sysUrl, "_blank", "noopener"); return; }
        document.getElementById("sysModalTitle").textContent = button.dataset.sysName;
        document.getElementById("sysModalKicker").textContent = button.dataset.sysStatus || "Sistema real — teste agora";
        document.getElementById("sysOpenTab").href = button.dataset.sysUrl;
        document.getElementById("sysLoading").hidden = false;
        frame.title = button.dataset.sysName + " — sistema em teste";
        frame.src = button.dataset.sysUrl;
        modal.hidden = false;
        document.body.classList.add("modal-open");
        document.getElementById("sysClose").focus();
      });
    });
  }

  function applyNiches(content) {
    var base = document.querySelector("#nichos .niche-base");
    if (base && list(content.nichesBase).length) {
      base.innerHTML = list(content.nichesBase).map(function (item) {
        return "<div><strong>" + esc(item.title) + "</strong><span>" + esc(item.text) + "</span></div>";
      }).join("");
    }
    var grid = document.getElementById("nicheGrid");
    var niches = visibleSorted(content.niches);
    if (!grid || !niches.length) return;
    grid.innerHTML = niches.map(function (niche, index) {
      return '<article class="niche-card" data-cat="' + esc(niche.category || "conteudo") +
        '" data-search="' + esc(niche.search || "") + '">' +
        '<div class="niche-top"><span class="niche-num">/' + String(index + 1).padStart(2, "0") +
        '</span><span class="niche-ref">' + esc(niche.reference) + '</span></div>' +
        '<h3>' + esc(niche.title) + '</h3><p>' + esc(niche.description) + '</p>' +
        '<ul class="niche-core">' + list(niche.core).map(function (item) {
          return "<li>" + esc(item) + "</li>";
        }).join("") + '</ul>' +
        '<details><summary>Ver sistema completo</summary><div class="niche-groups">' +
        list(niche.groups).map(function (group) {
          return '<div class="niche-group"><h4>' + esc(group.title) + '</h4><ul>' +
            list(group.items).map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") +
            '</ul></div>';
        }).join("") + '</div></details>' +
        '<a class="niche-cta" href="#contato">Quero esse sistema →</a></article>';
    }).join("");
    var count = document.getElementById("nicheCount");
    if (count) count.textContent = niches.length === 1 ? "1 nicho completo" : niches.length + " nichos completos";
    var search = document.getElementById("nicheSearch");
    if (search) search.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function applyServicesAndPricing(content) {
    var servicesBox = document.querySelector("#servicos .svc");
    var services = visibleSorted(content.services);
    if (servicesBox && services.length) {
      servicesBox.innerHTML = services.map(function (service, index) {
        return '<div class="svc-row' + (service.featured ? " featured" : "") + '">' +
          '<span class="idx">/' + String(index + 1).padStart(2, "0") + '</span><div>' +
          '<h3>' + esc(service.title) + '</h3><p>' + esc(service.description) + '</p>' +
          '<div class="tags">' + list(service.tags).map(function (tag) {
            return '<span class="tag">' + esc(tag) + '</span>';
          }).join("") + '</div>' +
          (service.priceLabel ? '<span class="svc-price">' + esc(service.priceLabel) + '</span>' : '') +
          '</div></div>';
      }).join("");
    }
    var pricingBox = document.querySelector("#precos .pricing");
    var pricing = visibleSorted(content.pricing);
    if (pricingBox && pricing.length) {
      pricingBox.innerHTML = pricing.map(function (plan) {
        return '<article class="price-card' + (plan.featured ? " featured" : "") + '">' +
          (plan.badge ? '<span class="price-badge">' + esc(plan.badge) + '</span>' : '') +
          '<span class="kind">' + esc(plan.kind) + '</span><h3>' + esc(plan.title) + '</h3>' +
          '<div class="price-value"><span class="amount"><small>R$</small> ' + money(plan.price) + '</span>' +
          (plan.oldPrice ? '<span class="price-old">R$ ' + money(plan.oldPrice) + '</span>' : '') + '</div>' +
          '<p class="desc">' + esc(plan.description) + '</p>' +
          '<ul class="price-list">' + list(plan.items).map(function (item) {
            return "<li>" + esc(item) + "</li>";
          }).join("") + '</ul>' +
          '<a class="btn ' + (plan.featured ? "btn-primary" : "btn-ghost") + '" href="#contato">' +
          esc(plan.buttonLabel || "Quero esse pacote") + '</a></article>';
      }).join("");
    }
    setText("#precos .pricing-note", content.pricingNote);
  }

  function applyProcessAboutContact(content) {
    var steps = document.querySelector("#processo .steps");
    var process = visibleSorted(content.process);
    if (steps && process.length) {
      steps.innerHTML = process.map(function (step, index) {
        return '<div class="step"><span class="n">' + (index + 1) + '</span><h3>' +
          esc(step.title) + '</h3><p>' + esc(step.text) + '</p></div>';
      }).join("");
    }
    var aboutText = document.querySelector("#sobre .about-text");
    if (aboutText && list(content.about?.paragraphs).length) {
      aboutText.innerHTML = list(content.about.paragraphs).map(function (p, index) {
        return '<p' + (index > 0 ? ' class="dim"' : '') + '>' + esc(p) + '</p>';
      }).join("");
    }
    if (content.about?.photoUrl) {
      var photo = document.querySelector("#sobre .about-photo");
      if (photo) photo.src = content.about.photoUrl;
    }
    setText("#contato .contact-box h2", content.contact?.title);
    setText("#contato .contact-box p", content.contact?.text);
    var linksBox = document.querySelector("#contato .contact-links");
    var links = visibleSorted(content.contact?.links);
    if (linksBox && links.length) {
      linksBox.innerHTML = links.map(function (link) {
        var external = /^https?:\/\//i.test(link.href || "");
        return '<a class="contact-link" href="' + esc(safeHref(link.href)) + '"' +
          (external ? ' target="_blank" rel="noopener"' : '') + '>' +
          '<span class="label">' + esc(link.label) + '</span>' +
          '<span class="value">' + esc(link.value) + (external ? ' ↗' : '') + '</span></a>';
      }).join("");
    }
    var footerParts = document.querySelectorAll("footer .wrap span");
    if (footerParts[0] && content.footer?.left) footerParts[0].textContent = content.footer.left;
    if (footerParts[1] && content.footer?.right) footerParts[1].textContent = content.footer.right;
  }

  function apply(payload) {
    if (!payload || typeof payload !== "object") return;
    var content = payload.content || {};
    if (content && Object.keys(content).length) {
      applyHero(content);
      applyHeadings(content);
      applySystems(content);
      applyNiches(content);
      applyServicesAndPricing(content);
      applyProcessAboutContact(content);
      applySections(content);
    }
    applyIdentities(payload.identities);
    document.documentElement.dataset.portfolioContent = "painel";
  }

  function readCache() {
    try {
      var cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
      if (cached && Date.now() - cached.at < CACHE_MS) return cached.payload;
    } catch (e) {}
    return null;
  }
  function saveCache(payload) {
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), payload: payload })); } catch (e) {}
  }

  function fetchJson(path) {
    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 4500);
    return fetch(SB_URL + path, {
      headers: { apikey: SB_KEY, Authorization: "Bearer " + SB_KEY },
      signal: controller.signal,
      cache: "default",
    }).then(function (response) {
      clearTimeout(timer);
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    }).catch(function (error) {
      clearTimeout(timer);
      throw error;
    });
  }

  function load() {
    var cached = readCache();
    if (cached) apply(cached);
    Promise.all([
      fetchJson("/rest/v1/portfolio_content?id=eq.principal&select=published_data"),
      fetchJson("/rest/v1/portfolio_identities?published=eq.true&select=id,slug,legacy_key,name,category,slogan,description,palette,typography,tags,pages,cover_index,sort_order&order=sort_order.asc"),
    ]).then(function (results) {
      var payload = {
        content: results[0]?.[0]?.published_data || null,
        identities: results[1] || [],
      };
      if (payload.content || payload.identities.length) {
        apply(payload);
        saveCache(payload);
      }
    }).catch(function () {
      /* Fallback embutido permanece. Sem erro para o visitante. */
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", load);
  else load();
})();
