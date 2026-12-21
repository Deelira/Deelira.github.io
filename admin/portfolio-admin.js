import {
  PDF_LIMITS, extractPalette, formatBRL, moveItem, normalizePalette,
  slugify, suggestIdentityFromPdf, validateContent, validatePageCount, validatePdfMeta,
} from "./portfolio-core.js";
import { PORTFOLIO_SEED } from "./portfolio-seed.js";

const SB_URL = "https://xlwtwfnfkpsuktjhlraf.supabase.co";
const SB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhsd3R3Zm5ma3BzdWt0amhscmFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyMDQzNzYsImV4cCI6MjExMjc4MDM3Nn0.DLoYZyDZ_XPxQNxi18AHWFb4iXtd4M3XQC3ZCZlpp-Q";
const LOGIN_EMAIL = "alisson@lira.com.br";
const DEMO = new URLSearchParams(location.search).has("demo");
const sb = window.supabase?.createClient(SB_URL, SB_KEY, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
});

const VIEWS = [
  ["geral", "Visão geral", "O estado do portfólio e os atalhos principais."],
  ["identidades", "Identidades visuais", "Envie o PDF, revise o container gerado e publique."],
  ["conteudo", "Hero e seções", "Textos principais, ordem e visibilidade das seções."],
  ["sistemas", "Sistemas", "Cards de sistemas reais para testar."],
  ["nichos", "Nichos", "Os sistemas completos por área de negócio."],
  ["servicos", "Serviços e preços", "Serviços, pacotes e valores exibidos ao final."],
  ["institucional", "Processo, sobre e contato", "Processo, apresentação, canais e rodapé."],
];

let session = null;
let content = structuredClone(PORTFOLIO_SEED);
let identities = [];
let currentView = "geral";
let selectedIdentityId = null;
let dirty = false;
let backendReady = false;
let loginMode = "entrar";

const $ = (id) => document.getElementById(id);
const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clone = (value) => structuredClone(value);
const lines = (value) => String(value || "").split("\n").map((v) => v.trim()).filter(Boolean);
const joinLines = (value) => (Array.isArray(value) ? value.join("\n") : "");

function message(text, kind = "") {
  const el = $("global-message");
  el.textContent = text;
  el.className = "message " + kind;
  el.hidden = !text;
  if (text) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function setDirty(value = true, label) {
  dirty = value;
  $("save-state").textContent = label || (value ? "Alterações não salvas" : "Tudo salvo");
}

function publicImage(path) {
  if (!path) return "";
  if (/^(https?:|blob:|data:)/i.test(path)) return path;
  return `${SB_URL}/storage/v1/object/public/portfolio-public/${String(path).split("/").map(encodeURIComponent).join("/")}`;
}

function field(label, path, value, options = {}) {
  const type = options.type || "text";
  const attrs = `data-path="${esc(path)}" ${options.required ? "required" : ""} ${options.step ? `step="${options.step}"` : ""}`;
  if (type === "textarea") {
    return `<label class="${options.wide ? "wide" : ""}">${esc(label)}
      <textarea ${attrs} rows="${options.rows || 4}">${esc(value ?? "")}</textarea></label>`;
  }
  if (type === "checkbox") {
    return `<label class="check"><input type="checkbox" data-path="${esc(path)}" ${value ? "checked" : ""}> ${esc(label)}</label>`;
  }
  if (type === "select") {
    return `<label>${esc(label)}<select ${attrs}>${options.options.map(([v, l]) =>
      `<option value="${esc(v)}" ${String(value) === String(v) ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></label>`;
  }
  return `<label class="${options.wide ? "wide" : ""}">${esc(label)}
    <input type="${type}" ${attrs} value="${esc(value ?? "")}"></label>`;
}

function getPath(object, path) {
  return path.split(".").reduce((acc, key) => acc?.[key], object);
}
function setPath(object, path, value) {
  const parts = path.split(".");
  let target = object;
  for (const part of parts.slice(0, -1)) target = target[part];
  target[parts.at(-1)] = value;
}

function bindContentFields(root = document) {
  root.querySelectorAll("[data-path]").forEach((input) => {
    input.addEventListener("input", () => {
      let value = input.type === "checkbox" ? input.checked : input.value;
      if (input.type === "number") value = input.value === "" ? null : Number(input.value);
      if (input.dataset.lines) value = lines(input.value);
      if (input.dataset.json) {
        try { value = JSON.parse(input.value || "[]"); input.setCustomValidity(""); }
        catch { input.setCustomValidity("JSON inválido. Confira vírgulas e aspas."); return; }
      }
      setPath(content, input.dataset.path, value);
      setDirty();
    });
  });
}

function itemTools(listName, index, total) {
  return `<div class="item-tools">
    <button class="btn small" type="button" data-move="${listName}:${index}:-1" ${index === 0 ? "disabled" : ""}>↑ Subir</button>
    <button class="btn small" type="button" data-move="${listName}:${index}:1" ${index === total - 1 ? "disabled" : ""}>↓ Descer</button>
    <button class="btn small danger" type="button" data-delete="${listName}:${index}">Excluir</button>
  </div>`;
}

function bindListTools(root = document) {
  root.querySelectorAll("[data-move]").forEach((button) => button.addEventListener("click", () => {
    const [listName, index, delta] = button.dataset.move.split(":");
    const list = getPath(content, listName);
    setPath(content, listName, moveItem(list, Number(index), Number(index) + Number(delta)));
    setDirty(); render();
  }));
  root.querySelectorAll("[data-delete]").forEach((button) => button.addEventListener("click", () => {
    const [listName, index] = button.dataset.delete.split(":");
    if (!confirm("Excluir este item do rascunho?")) return;
    getPath(content, listName).splice(Number(index), 1);
    getPath(content, listName).forEach((item, i) => { item.order = i + 1; });
    setDirty(); render();
  }));
  root.querySelectorAll("[data-add]").forEach((button) => button.addEventListener("click", () => {
    const listName = button.dataset.add;
    const list = getPath(content, listName);
    list.push(newItem(listName, list.length + 1));
    setDirty(); render();
  }));
}

function newItem(listName, order) {
  const base = { id: `item-${Date.now()}`, visible: true, order };
  if (listName === "systems") return { ...base, name: "Novo sistema", badge: "● Teste agora", description: "", tags: [], imageUrl: "", imageAlt: "", url: "", status: "", buttonLabel: "Testar o sistema ↗", featured: false };
  if (listName === "nichesBase") return { title: "Nova base", text: "" };
  if (listName === "niches") return { ...base, category: "conteudo", reference: "Padrão · Referência", title: "Novo nicho", description: "", core: [], groups: [{ title: "Cliente vê", items: [] }, { title: "Você controla", items: [] }, { title: "Automação e números", items: [] }], search: "" };
  if (listName === "services") return { ...base, title: "Novo serviço", description: "", tags: [], priceLabel: "", featured: false };
  if (listName === "pricing") return { ...base, kind: "Novo pacote", title: "Pacote", price: 0, oldPrice: null, badge: "", description: "", items: [], buttonLabel: "Quero esse pacote", featured: false };
  if (listName === "process") return { ...base, title: "Nova etapa", text: "" };
  if (listName === "contact.links") return { ...base, label: "Canal", value: "", href: "" };
  return base;
}

function editorItem(title, body, open = false) {
  return `<details class="editor-item" ${open ? "open" : ""}>
    <summary>${esc(title)}</summary><div class="editor-body">${body}</div></details>`;
}

function renderNav() {
  const navHtml = VIEWS.map(([id, label]) =>
    `<button type="button" class="nav-item ${currentView === id ? "active" : ""}" data-view="${id}">${esc(label)}</button>`
  ).join("");
  $("main-nav").innerHTML = navHtml;
  $("mobile-nav").innerHTML = navHtml;
  document.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => {
    currentView = button.dataset.view;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }));
  const view = VIEWS.find(([id]) => id === currentView);
  $("view-title").textContent = view[1];
  $("view-subtitle").textContent = view[2];
}

function render() {
  renderNav();
  const root = $("view-root");
  if (currentView === "geral") root.innerHTML = viewGeneral();
  else if (currentView === "identidades") root.innerHTML = viewIdentities();
  else if (currentView === "conteudo") root.innerHTML = viewContent();
  else if (currentView === "sistemas") root.innerHTML = viewSystems();
  else if (currentView === "nichos") root.innerHTML = viewNiches();
  else if (currentView === "servicos") root.innerHTML = viewServices();
  else root.innerHTML = viewInstitutional();
  bindContentFields(root);
  bindListTools(root);
  bindIdentityActions(root);
}

function viewGeneral() {
  const published = identities.filter((i) => i.published).length;
  return `
    <div class="grid three">
      <section class="card stat"><b>${identities.length}</b><span>identidades cadastradas</span></section>
      <section class="card stat"><b>${published}</b><span>identidades publicadas</span></section>
      <section class="card stat"><b>${content.niches?.length || 0}</b><span>nichos no portfólio</span></section>
    </div>
    <section class="card">
      <div class="card-head"><div><h2>Fluxo seguro</h2>
      <p>Editar não muda o site na hora. Primeiro salve o rascunho, confira e depois publique.</p></div></div>
      <div class="actions">
        <button class="btn primary" type="button" data-go="identidades">Nova identidade pelo PDF</button>
        <button class="btn" type="button" data-go="servicos">Editar preços</button>
        <a class="btn" href="https://alissonlira.com.br" target="_blank" rel="noopener">Ver portfólio ↗</a>
      </div>
      ${backendReady ? "" : `<p class="message warning" style="margin-top:18px">
        O banco do painel ainda não respondeu. Você pode revisar o conteúdo atual aqui,
        mas salvar/publicar só libera depois de rodar o SQL de instalação.</p>`}
    </section>`;
}

function viewContent() {
  const hero = content.hero || {};
  return `
    <section class="card">
      <div class="card-head"><div><h2>Hero</h2><p>A primeira tela, sem preço: trabalho primeiro.</p></div></div>
      <div class="field-grid">
        ${field("Status", "hero.status", hero.status)}
        ${field("Título principal", "hero.title", hero.title)}
        ${field("Texto principal", "hero.lead", hero.lead, { type: "textarea", wide: true })}
        ${field("Botão principal", "hero.primaryLabel", hero.primaryLabel)}
        ${field("Link do botão principal", "hero.primaryHref", hero.primaryHref)}
        ${field("Botão secundário", "hero.secondaryLabel", hero.secondaryLabel)}
        ${field("Link do botão secundário", "hero.secondaryHref", hero.secondaryHref)}
        ${field("Selo dos sistemas", "hero.systemsBadge", hero.systemsBadge)}
        ${field("Título da chamada de sistemas", "hero.systemsTitle", hero.systemsTitle)}
        ${field("Texto da chamada de sistemas", "hero.systemsText", hero.systemsText, { type: "textarea", wide: true })}
        ${field("Botão da chamada", "hero.systemsButton", hero.systemsButton)}
        ${field("Linha de especialidades", "hero.meta", hero.meta)}
        ${field("Letreiro", "hero.marquee", hero.marquee, { type: "textarea", wide: true, rows: 2 })}
      </div>
    </section>
    <section class="card">
      <div class="card-head"><div><h2>Títulos das seções</h2><p>Nome e introdução de cada parte da página.</p></div></div>
      ${Object.entries(content.headings || {}).map(([id, heading]) => editorItem(heading.title || id, `
        <div class="field-grid">
          ${field("Título", `headings.${id}.title`, heading.title)}
          ${field("Selo pequeno", `headings.${id}.label`, heading.label)}
          ${field("Introdução", `headings.${id}.intro`, heading.intro, { type: "textarea", wide: true })}
        </div>`)).join("")}
    </section>
    <section class="card">
      <div class="card-head"><div><h2>Ordem e visibilidade</h2>
      <p>Suba, desça ou esconda seções. O menu acompanha automaticamente.</p></div></div>
      ${(content.sections || []).map((section, index) => editorItem(section.label, `
        <div class="field-grid">
          ${field("Nome no menu", `sections.${index}.label`, section.label)}
          ${field("Mostrar seção", `sections.${index}.visible`, section.visible, { type: "checkbox" })}
        </div>${itemTools("sections", index, content.sections.length)}`)).join("")}
    </section>`;
}

function viewSystems() {
  return `<section class="card">
    <div class="card-head"><div><h2>Sistemas para testar</h2>
    <p>URL vazia de imagem mantém a imagem atual embutida quando o nome é o mesmo.</p></div>
    <button class="btn primary" type="button" data-add="systems">+ Novo sistema</button></div>
    ${(content.systems || []).map((system, index) => editorItem(system.name, `
      <div class="field-grid">
        ${field("Nome", `systems.${index}.name`, system.name)}
        ${field("Selo", `systems.${index}.badge`, system.badge)}
        ${field("Descrição", `systems.${index}.description`, system.description, { type: "textarea", wide: true })}
        <label class="wide">Tags, uma por linha<textarea data-path="systems.${index}.tags" data-lines="1">${esc(joinLines(system.tags))}</textarea></label>
        ${field("URL do sistema", `systems.${index}.url`, system.url)}
        ${field("Status no pop-up", `systems.${index}.status`, system.status)}
        ${field("URL da imagem (opcional)", `systems.${index}.imageUrl`, system.imageUrl)}
        ${field("Texto alternativo da imagem", `systems.${index}.imageAlt`, system.imageAlt)}
        ${field("Texto do botão", `systems.${index}.buttonLabel`, system.buttonLabel)}
        ${field("Destaque", `systems.${index}.featured`, system.featured, { type: "checkbox" })}
        ${field("Mostrar", `systems.${index}.visible`, system.visible, { type: "checkbox" })}
      </div>${itemTools("systems", index, content.systems.length)}`)).join("")}
  </section>`;
}

function viewNiches() {
  return `
  <section class="card">
    <div class="card-head"><div><h2>Base de todos os sistemas</h2><p>Os seis blocos antes da lista de nichos.</p></div>
    <button class="btn" type="button" data-add="nichesBase">+ Bloco</button></div>
    ${(content.nichesBase || []).map((item, index) => editorItem(item.title, `
      <div class="field-grid">
        ${field("Título", `nichesBase.${index}.title`, item.title)}
        ${field("Texto", `nichesBase.${index}.text`, item.text, { type: "textarea" })}
      </div>${itemTools("nichesBase", index, content.nichesBase.length)}`)).join("")}
  </section>
  <section class="card">
    <div class="card-head"><div><h2>Nichos completos</h2><p>Busca, filtro, resumo e detalhes de cada sistema.</p></div>
    <button class="btn primary" type="button" data-add="niches">+ Novo nicho</button></div>
    ${(content.niches || []).map((niche, index) => editorItem(niche.title, `
      <div class="field-grid">
        ${field("Título", `niches.${index}.title`, niche.title)}
        ${field("Referência", `niches.${index}.reference`, niche.reference)}
        ${field("Categoria", `niches.${index}.category`, niche.category, { type: "select", options: [["vendas", "Vendas e pedidos"], ["agenda", "Agenda e saúde"], ["conteudo", "Conteúdo e educação"]] })}
        ${field("Palavras de busca", `niches.${index}.search`, niche.search)}
        ${field("Descrição", `niches.${index}.description`, niche.description, { type: "textarea", wide: true })}
        <label class="wide">Recursos principais, um por linha<textarea data-path="niches.${index}.core" data-lines="1">${esc(joinLines(niche.core))}</textarea></label>
        <label class="wide">Detalhes completos (JSON)
          <textarea data-path="niches.${index}.groups" data-json="1" rows="10">${esc(JSON.stringify(niche.groups || [], null, 2))}</textarea>
        </label>
        ${field("Mostrar", `niches.${index}.visible`, niche.visible, { type: "checkbox" })}
      </div>${itemTools("niches", index, content.niches.length)}`)).join("")}
  </section>`;
}

function viewServices() {
  return `
  <section class="card">
    <div class="card-head"><div><h2>Serviços</h2><p>As formas de trabalhar com você.</p></div>
    <button class="btn" type="button" data-add="services">+ Serviço</button></div>
    ${(content.services || []).map((service, index) => editorItem(service.title, `
      <div class="field-grid">
        ${field("Título", `services.${index}.title`, service.title)}
        ${field("Linha de preço", `services.${index}.priceLabel`, service.priceLabel)}
        ${field("Descrição", `services.${index}.description`, service.description, { type: "textarea", wide: true })}
        <label class="wide">Tags, uma por linha<textarea data-path="services.${index}.tags" data-lines="1">${esc(joinLines(service.tags))}</textarea></label>
        ${field("Destaque", `services.${index}.featured`, service.featured, { type: "checkbox" })}
        ${field("Mostrar", `services.${index}.visible`, service.visible, { type: "checkbox" })}
      </div>${itemTools("services", index, content.services.length)}`)).join("")}
  </section>
  <section class="card">
    <div class="card-head"><div><h2>Preços e pacotes</h2><p>Valores no final da página, depois do trabalho.</p></div>
    <button class="btn primary" type="button" data-add="pricing">+ Pacote</button></div>
    ${(content.pricing || []).map((plan, index) => editorItem(`${plan.title} — R$ ${formatBRL(plan.price)}`, `
      <div class="field-grid">
        ${field("Tipo", `pricing.${index}.kind`, plan.kind)}
        ${field("Título", `pricing.${index}.title`, plan.title)}
        ${field("Preço (R$)", `pricing.${index}.price`, plan.price, { type: "number", step: "1" })}
        ${field("Preço antigo (R$, opcional)", `pricing.${index}.oldPrice`, plan.oldPrice, { type: "number", step: "1" })}
        ${field("Selo", `pricing.${index}.badge`, plan.badge)}
        ${field("Botão", `pricing.${index}.buttonLabel`, plan.buttonLabel)}
        ${field("Descrição", `pricing.${index}.description`, plan.description, { type: "textarea", wide: true })}
        <label class="wide">Itens inclusos, um por linha<textarea data-path="pricing.${index}.items" data-lines="1">${esc(joinLines(plan.items))}</textarea></label>
        ${field("Destaque", `pricing.${index}.featured`, plan.featured, { type: "checkbox" })}
        ${field("Mostrar", `pricing.${index}.visible`, plan.visible, { type: "checkbox" })}
      </div>${itemTools("pricing", index, content.pricing.length)}`)).join("")}
    <div class="field-grid">${field("Observação abaixo dos pacotes", "pricingNote", content.pricingNote, { type: "textarea", wide: true })}</div>
  </section>`;
}

function viewInstitutional() {
  return `
  <section class="card">
    <div class="card-head"><div><h2>Como funciona</h2><p>Etapas do primeiro contato até a entrega.</p></div>
    <button class="btn" type="button" data-add="process">+ Etapa</button></div>
    ${(content.process || []).map((step, index) => editorItem(step.title, `
      <div class="field-grid">
        ${field("Título", `process.${index}.title`, step.title)}
        ${field("Mostrar", `process.${index}.visible`, step.visible, { type: "checkbox" })}
        ${field("Texto", `process.${index}.text`, step.text, { type: "textarea", wide: true })}
      </div>${itemTools("process", index, content.process.length)}`)).join("")}
  </section>
  <section class="card">
    <div class="card-head"><div><h2>Sobre</h2><p>Apresentação e foto. URL vazia mantém a foto atual.</p></div></div>
    <div class="field-grid">
      <label class="wide">Parágrafos, separados por linha em branco
        <textarea id="about-paragraphs" rows="9">${esc((content.about?.paragraphs || []).join("\n\n"))}</textarea></label>
      ${field("URL da foto (opcional)", "about.photoUrl", content.about?.photoUrl || "")}
    </div>
  </section>
  <section class="card">
    <div class="card-head"><div><h2>Contato e rodapé</h2><p>Canais que o futuro cliente usa para chamar você.</p></div>
    <button class="btn" type="button" data-add="contact.links">+ Canal</button></div>
    <div class="field-grid">
      ${field("Título do contato", "contact.title", content.contact?.title)}
      ${field("Texto do contato", "contact.text", content.contact?.text, { type: "textarea" })}
    </div>
    ${(content.contact?.links || []).map((link, index) => editorItem(link.label, `
      <div class="field-grid">
        ${field("Canal", `contact.links.${index}.label`, link.label)}
        ${field("Texto exibido", `contact.links.${index}.value`, link.value)}
        ${field("Link", `contact.links.${index}.href`, link.href)}
        ${field("Mostrar", `contact.links.${index}.visible`, link.visible, { type: "checkbox" })}
      </div>${itemTools("contact.links", index, content.contact.links.length)}`)).join("")}
    <div class="field-grid">
      ${field("Rodapé esquerdo", "footer.left", content.footer?.left)}
      ${field("Rodapé direito", "footer.right", content.footer?.right)}
    </div>
  </section>`;
}

function identityCover(identity) {
  const pages = identity.pages || [];
  return pages[Math.min(identity.cover_index || 0, Math.max(0, pages.length - 1))] || null;
}

function viewIdentities() {
  const selected = identities.find((i) => i.id === selectedIdentityId) || identities[0] || null;
  if (selected) selectedIdentityId = selected.id;
  return `
  <section class="card upload-zone" id="pdf-zone">
    <span class="eyebrow">Nova identidade visual</span>
    <h3>Envie o PDF que você entrega ao cliente</h3>
    <p class="note">Eu leio as páginas aqui no aparelho, gero imagens otimizadas sem corte,
    sugiro nome, capa e paleta, e deixo tudo como rascunho para você revisar.
    Limite: 30 MB e ${PDF_LIMITS.maxPages} páginas.</p>
    <label>Arquivo PDF da identidade
      <input id="pdf-input" type="file" accept="application/pdf,.pdf">
    </label>
    <div id="pdf-progress" hidden>
      <div class="progress"><i id="pdf-progress-bar"></i></div>
      <p id="pdf-progress-text" class="note" role="status"></p>
    </div>
  </section>

  <section class="card">
    <div class="card-head"><div><h2>Identidades cadastradas</h2>
    <p>Café do Vale e Ana Clara continuam com as imagens atuais até você importar o PDF delas.</p></div></div>
    <div class="identity-list">
      ${identities.map((identity) => {
        const cover = identityCover(identity);
        return `<article class="identity-card">
          <div class="identity-cover">${cover
            ? `<img src="${esc(publicImage(cover.thumbPath || cover.path))}" alt="">`
            : "Imagem atual<br>do portfólio"}</div>
          <div>
            <span class="pill ${identity.published ? "ok" : "warn"}">${identity.published ? "Publicada" : "Rascunho"}</span>
            <h3>${esc(identity.name)}</h3>
            <div class="mini-palette">${normalizePalette(identity.palette).map((c) =>
              `<i style="background:${esc(c.hex)}"></i>`).join("")}</div>
            <p class="note">${(identity.pages || []).length} página(s) gerada(s)${identity.legacy_key ? " · fallback atual" : ""}</p>
            <div class="actions">
              <button class="btn small ${identity.id === selectedIdentityId ? "primary" : ""}" type="button" data-select-identity="${identity.id}">Editar</button>
              <button class="btn small" type="button" data-preview-identity="${identity.id}">Prévia</button>
            </div>
          </div>
        </article>`;
      }).join("") || '<p class="note">Nenhuma identidade cadastrada ainda.</p>'}
    </div>
  </section>
  ${selected ? identityEditor(selected) : ""}`;
}

function identityEditor(identity) {
  const pages = identity.pages || [];
  return `<section class="card" id="identity-editor">
    <div class="card-head">
      <div><span class="pill ${identity.published ? "ok" : "warn"}">${identity.published ? "Publicada" : "Rascunho"}</span>
      <h2>${esc(identity.name)}</h2><p>Revise o que foi gerado antes de publicar.</p></div>
      <div class="actions">
        <button class="btn" type="button" data-preview-identity="${identity.id}">Prévia</button>
        <button class="btn primary" type="button" id="save-identity">Salvar identidade</button>
        <button class="btn" type="button" id="toggle-identity">${identity.published ? "Despublicar" : "Publicar"}</button>
      </div>
    </div>
    <div class="field-grid">
      <label>Nome<input id="identity-name" value="${esc(identity.name)}"></label>
      <label>Categoria<input id="identity-category" value="${esc(identity.category || "")}"></label>
      <label>Slogan<input id="identity-slogan" value="${esc(identity.slogan || "")}"></label>
      <label>Tipografia<input id="identity-typography" value="${esc(identity.typography || "")}"></label>
      <label class="wide">Descrição<textarea id="identity-description" rows="5">${esc(identity.description || "")}</textarea></label>
      <label class="wide">O que foi entregue, um item por linha
        <textarea id="identity-tags" rows="5">${esc(joinLines(identity.tags))}</textarea></label>
      <label>Ordem<input id="identity-order" type="number" value="${identity.sort_order || 0}"></label>
      <label>Trocar PDF e gerar de novo<input id="identity-pdf-replace" type="file" accept="application/pdf,.pdf"></label>
    </div>

    <h3 style="margin-top:26px">Paleta</h3>
    <div class="palette-editor" id="palette-editor">
      ${normalizePalette(identity.palette).map((color, index) => paletteRow(color, index)).join("")}
    </div>
    <div class="actions" style="margin-top:12px">
      <button class="btn small" type="button" id="add-color">+ Cor</button>
    </div>

    <h3 style="margin-top:26px">Páginas do PDF</h3>
    ${pages.length ? `<div class="page-grid">${pages.map((page, index) => `
      <article class="page-card">
        <img src="${esc(publicImage(page.thumbPath || page.path))}" alt="Página ${index + 1}">
        <div class="page-card-body">
          <strong>Página ${index + 1}</strong>
          <label class="check"><input type="radio" name="identity-cover" value="${index}" ${index === (identity.cover_index || 0) ? "checked" : ""}> Foto principal</label>
          <div class="actions">
            <button class="btn small" type="button" data-page-move="${index}:-1" ${index === 0 ? "disabled" : ""}>↑</button>
            <button class="btn small" type="button" data-page-move="${index}:1" ${index === pages.length - 1 ? "disabled" : ""}>↓</button>
            <button class="btn small danger" type="button" data-page-delete="${index}">Remover</button>
          </div>
        </div>
      </article>`).join("")}</div>`
      : '<p class="note">Sem páginas geradas: esta identidade usa as imagens atuais embutidas no portfólio.</p>'}

    <div class="actions" style="margin-top:24px">
      <button class="btn danger" type="button" id="delete-identity">Excluir identidade</button>
      <span class="note">${identity.source_filename ? `PDF: ${esc(identity.source_filename)}` : "PDF original ainda não importado"}</span>
    </div>
  </section>`;
}

function paletteRow(color, index) {
  return `<div class="palette-row" data-palette-row="${index}">
    <label>Cor<input type="color" data-palette-color value="${esc(color.hex)}"></label>
    <label>Nome<input data-palette-name value="${esc(color.name || "")}" placeholder="Nome opcional"></label>
    <label class="hex-field">Código<input data-palette-hex value="${esc(color.hex)}" pattern="#[0-9A-Fa-f]{6}"></label>
    <button class="btn small danger" type="button" data-palette-delete="${index}">Excluir</button>
  </div>`;
}

function readIdentityEditor(identity) {
  identity.name = $("identity-name").value.trim() || identity.name;
  identity.slug = slugify(identity.name);
  identity.category = $("identity-category").value.trim();
  identity.slogan = $("identity-slogan").value.trim();
  identity.typography = $("identity-typography").value.trim();
  identity.description = $("identity-description").value.trim();
  identity.tags = lines($("identity-tags").value);
  identity.sort_order = Number($("identity-order").value) || 0;
  identity.palette = normalizePalette([...document.querySelectorAll("[data-palette-row]")].map((row) => ({
    name: row.querySelector("[data-palette-name]").value,
    hex: row.querySelector("[data-palette-hex]").value || row.querySelector("[data-palette-color]").value,
  })));
  const cover = document.querySelector('input[name="identity-cover"]:checked');
  if (cover) identity.cover_index = Number(cover.value);
  return identity;
}

function bindIdentityActions(root) {
  root.querySelectorAll("[data-go]").forEach((button) => button.addEventListener("click", () => {
    currentView = button.dataset.go; render();
  }));
  const about = $("about-paragraphs");
  if (about) about.addEventListener("input", () => {
    content.about.paragraphs = about.value.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
    setDirty();
  });

  const pdfInput = $("pdf-input");
  if (pdfInput) {
    pdfInput.addEventListener("change", () => {
      if (pdfInput.files[0]) processPdf(pdfInput.files[0]).catch(showError);
    });
    const zone = $("pdf-zone");
    ["dragenter", "dragover"].forEach((event) => zone.addEventListener(event, (e) => {
      e.preventDefault(); zone.classList.add("drag");
    }));
    ["dragleave", "drop"].forEach((event) => zone.addEventListener(event, (e) => {
      e.preventDefault(); zone.classList.remove("drag");
    }));
    zone.addEventListener("drop", (e) => {
      const file = e.dataTransfer.files[0];
      if (file) processPdf(file).catch(showError);
    });
  }

  root.querySelectorAll("[data-select-identity]").forEach((button) =>
    button.addEventListener("click", () => { selectedIdentityId = button.dataset.selectIdentity; render(); }));
  root.querySelectorAll("[data-preview-identity]").forEach((button) =>
    button.addEventListener("click", () => previewIdentity(button.dataset.previewIdentity)));

  const identity = identities.find((i) => i.id === selectedIdentityId);
  if (!identity || currentView !== "identidades") return;

  $("save-identity")?.addEventListener("click", async () => {
    readIdentityEditor(identity);
    await saveIdentity(identity);
    message("Identidade salva.", "success"); render();
  });
  $("toggle-identity")?.addEventListener("click", async () => {
    readIdentityEditor(identity);
    identity.published = !identity.published;
    identity.published_at = identity.published ? new Date().toISOString() : null;
    await saveIdentity(identity);
    message(identity.published ? "Identidade publicada no portfólio." : "Identidade despublicada.", "success");
    render();
  });
  $("delete-identity")?.addEventListener("click", async () => {
    if (!confirm(`Excluir ${identity.name}? As imagens geradas também serão apagadas.`)) return;
    await deleteIdentity(identity);
    identities = identities.filter((i) => i.id !== identity.id);
    selectedIdentityId = identities[0]?.id || null;
    message("Identidade excluída.", "success"); render();
  });
  $("identity-pdf-replace")?.addEventListener("change", (event) => {
    if (event.target.files[0]) processPdf(event.target.files[0], identity).catch(showError);
  });
  $("add-color")?.addEventListener("click", () => {
    readIdentityEditor(identity);
    identity.palette.push({ name: "", hex: "#FF6A26" });
    render();
  });
  root.querySelectorAll("[data-palette-delete]").forEach((button) =>
    button.addEventListener("click", () => {
      readIdentityEditor(identity);
      identity.palette.splice(Number(button.dataset.paletteDelete), 1);
      render();
    }));
  root.querySelectorAll("[data-palette-row]").forEach((row) => {
    const color = row.querySelector("[data-palette-color]");
    const hex = row.querySelector("[data-palette-hex]");
    color.addEventListener("input", () => { hex.value = color.value.toUpperCase(); });
    hex.addEventListener("input", () => {
      if (/^#[0-9a-f]{6}$/i.test(hex.value)) color.value = hex.value;
    });
  });
  root.querySelectorAll("[data-page-move]").forEach((button) =>
    button.addEventListener("click", () => {
      readIdentityEditor(identity);
      const [index, delta] = button.dataset.pageMove.split(":").map(Number);
      const pages = identity.pages || [];
      const target = index + delta;
      [pages[index], pages[target]] = [pages[target], pages[index]];
      if (identity.cover_index === index) identity.cover_index = target;
      else if (identity.cover_index === target) identity.cover_index = index;
      setDirty(); render();
    }));
  root.querySelectorAll("[data-page-delete]").forEach((button) =>
    button.addEventListener("click", () => {
      readIdentityEditor(identity);
      identity.pages.splice(Number(button.dataset.pageDelete), 1);
      identity.cover_index = Math.min(identity.cover_index || 0, Math.max(0, identity.pages.length - 1));
      setDirty(); render();
    }));
}

function previewIdentity(id) {
  let identity = identities.find((i) => i.id === id);
  if (!identity) return;
  if (identity.id === selectedIdentityId && $("identity-name")) identity = readIdentityEditor(clone(identity));
  const pages = identity.pages || [];
  const cover = identityCover(identity);
  $("preview-title").textContent = identity.name;
  $("preview-body").innerHTML = `<div class="preview-layout">
    <div>
      ${cover ? `<img class="preview-main" id="preview-main" src="${esc(publicImage(cover.path))}" alt="">`
        : '<div class="identity-cover" style="min-height:320px">Imagem atual do portfólio</div>'}
      <div class="preview-thumbs">${pages.map((page, index) =>
        `<button type="button" data-preview-page="${index}" aria-pressed="${index === (identity.cover_index || 0)}">
          <img src="${esc(publicImage(page.thumbPath || page.path))}" alt="Página ${index + 1}"></button>`).join("")}</div>
    </div>
    <div>
      <span class="eyebrow">${esc(identity.category || "Identidade visual")}</span>
      <h2>${esc(identity.name)}</h2>
      ${identity.slogan ? `<p><em>${esc(identity.slogan)}</em></p>` : ""}
      ${identity.description ? `<p>${esc(identity.description)}</p>` : ""}
      <h3>Paleta</h3>
      <div class="swatch-grid">${normalizePalette(identity.palette).map((color) =>
        `<span class="swatch"><i style="background:${esc(color.hex)}"></i>${esc(color.name || color.hex)}<small>${esc(color.hex)}</small></span>`).join("")}</div>
      ${identity.typography ? `<h3>Tipografia</h3><p>${esc(identity.typography)}</p>` : ""}
      <h3>O que foi entregue</h3>
      <div class="tags">${(identity.tags || []).map((tag) => `<span class="tag">${esc(tag)}</span>`).join("")}</div>
    </div>
  </div>`;
  document.querySelectorAll("[data-preview-page]").forEach((button) =>
    button.addEventListener("click", () => {
      const page = pages[Number(button.dataset.previewPage)];
      $("preview-main").src = publicImage(page.path);
      document.querySelectorAll("[data-preview-page]").forEach((b) =>
        b.setAttribute("aria-pressed", b === button ? "true" : "false"));
    }));
  $("identity-preview").showModal();
}

function setPdfProgress(percent, text) {
  const box = $("pdf-progress");
  if (!box) return;
  box.hidden = false;
  $("pdf-progress-bar").style.width = `${Math.max(0, Math.min(100, percent))}%`;
  $("pdf-progress-text").textContent = text;
}

async function canvasBlob(canvas, quality = PDF_LIMITS.quality) {
  const webp = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", quality));
  if (webp && webp.type === "image/webp") return { blob: webp, ext: "webp", type: "image/webp" };
  const jpeg = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
  if (!jpeg) throw new Error("Não consegui gerar a imagem desta página.");
  return { blob: jpeg, ext: "jpg", type: "image/jpeg" };
}

async function renderPdfPage(page, maxDimension) {
  const viewport = page.getViewport({ scale: 1 });
  const scale = Math.min(2.2, maxDimension / Math.max(viewport.width, viewport.height));
  const scaled = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(scaled.width));
  canvas.height = Math.max(1, Math.round(scaled.height));
  const context = canvas.getContext("2d", { alpha: false });
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: context, viewport: scaled }).promise;
  return canvas;
}

async function processPdf(file, existing = null) {
  if (!backendReady && !DEMO) {
    throw new Error("O banco do painel ainda não está instalado. Rode o SQL de instalação antes de importar o PDF.");
  }
  const buffer = await file.arrayBuffer();
  const header = new TextDecoder().decode(buffer.slice(0, 8));
  const validation = validatePdfMeta({ name: file.name, type: file.type, size: file.size, header });
  if (!validation.ok) throw new Error(validation.errors.join(" "));

  setPdfProgress(3, "Abrindo o PDF…");
  const pdfjs = await import("./vendor/pdf.min.mjs");
  pdfjs.GlobalWorkerOptions.workerSrc =
    new URL("./vendor/pdf.worker.min.mjs", import.meta.url).href;
  let pdf;
  try {
    pdf = await pdfjs.getDocument({ data: new Uint8Array(buffer) }).promise;
  } catch {
    throw new Error("Não consegui abrir este PDF. Se ele tiver senha, exporte uma cópia sem senha.");
  }
  const pageValidation = validatePageCount(pdf.numPages);
  if (!pageValidation.ok) throw new Error(pageValidation.error);

  const metadata = await pdf.getMetadata().catch(() => ({ info: {} }));
  const identityId = existing?.id || crypto.randomUUID();
  const folder = `identities/${identityId}`;
  const uploaded = [];
  const pages = [];
  const paletteSamples = [];
  const pageTexts = [];

  try {
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      setPdfProgress(5 + (pageNumber - 1) / pdf.numPages * 72,
        `Gerando página ${pageNumber} de ${pdf.numPages}…`);
      const page = await pdf.getPage(pageNumber);
      const textContent = await page.getTextContent().catch(() => ({ items: [] }));
      pageTexts.push(textContent.items.map((item) => item.str).join("\n"));

      const fullCanvas = await renderPdfPage(page, PDF_LIMITS.maxDimension);
      const thumbCanvas = await renderPdfPage(page, PDF_LIMITS.thumbDimension);
      const sampleContext = thumbCanvas.getContext("2d", { willReadFrequently: true });
      paletteSamples.push(sampleContext.getImageData(0, 0, thumbCanvas.width, thumbCanvas.height));

      const full = await canvasBlob(fullCanvas);
      const thumb = await canvasBlob(thumbCanvas, 0.82);
      const base = `page-${String(pageNumber).padStart(2, "0")}`;
      const path = `${folder}/${base}.${full.ext}`;
      const thumbPath = `${folder}/${base}-thumb.${thumb.ext}`;

      if (DEMO) {
        pages.push({
          path: URL.createObjectURL(full.blob), thumbPath: URL.createObjectURL(thumb.blob),
          width: fullCanvas.width, height: fullCanvas.height,
          bytes: full.blob.size, thumbBytes: thumb.blob.size,
        });
      } else {
        for (const [target, fileData] of [[path, full], [thumbPath, thumb]]) {
          const { error } = await sb.storage.from("portfolio-public")
            .upload(target, fileData.blob, { contentType: fileData.type, upsert: true, cacheControl: "31536000" });
          if (error) throw error;
          uploaded.push(target);
        }
        pages.push({
          path, thumbPath, width: fullCanvas.width, height: fullCanvas.height,
          bytes: full.blob.size, thumbBytes: thumb.blob.size,
        });
      }
      fullCanvas.width = fullCanvas.height = thumbCanvas.width = thumbCanvas.height = 1;
      page.cleanup();
    }

    let pdfPath = existing?.pdf_path || null;
    if (!DEMO) {
      setPdfProgress(84, "Guardando o PDF original em área privada…");
      pdfPath = `${folder}/original.pdf`;
      const { error } = await sb.storage.from("portfolio-private")
        .upload(pdfPath, file, { contentType: "application/pdf", upsert: true });
      if (error) throw error;
    }

    const suggestion = suggestIdentityFromPdf({
      filename: file.name, metadata: metadata.info || {}, pageTexts,
    });
    const identity = {
      ...(existing || {}),
      id: identityId,
      slug: existing?.slug || slugify(suggestion.name),
      legacy_key: existing?.legacy_key || null,
      name: existing?.name && existing.pages?.length ? existing.name : suggestion.name,
      category: existing?.category || "Identidade visual",
      slogan: existing?.slogan || suggestion.slogan,
      description: existing?.description || suggestion.description,
      palette: extractPalette(paletteSamples, 6),
      typography: existing?.typography || suggestion.typography,
      tags: existing?.tags?.length ? existing.tags : suggestion.tags,
      pages,
      cover_index: 0,
      pdf_path: pdfPath,
      source_filename: file.name,
      published: false,
      sort_order: existing?.sort_order || identities.length + 1,
    };

    setPdfProgress(93, "Salvando o rascunho para você revisar…");
    if (!DEMO) await saveIdentity(identity);
    const index = identities.findIndex((i) => i.id === identity.id);
    if (index >= 0) identities[index] = identity;
    else identities.push(identity);
    selectedIdentityId = identity.id;
    setPdfProgress(100, "Pronto. Confira nome, capa, paleta e páginas antes de publicar.");
    message("Container gerado como rascunho. Revise e publique quando estiver do seu jeito.", "success");
    render();
  } catch (error) {
    if (!DEMO && uploaded.length) {
      await sb.storage.from("portfolio-public").remove(uploaded).catch(() => {});
    }
    throw error;
  } finally {
    await pdf.destroy().catch(() => {});
  }
}

async function loadData() {
  if (DEMO) {
    backendReady = true;
    identities = [
      { id: "demo-cafe", slug: "cafe-do-vale", legacy_key: "cafe", name: "Café do Vale", category: "Identidade visual · Cafeteria", slogan: "“A pausa que o seu dia merece.”", description: "Identidade acolhedora, elegante e atemporal.", palette: [{ name: "Marrom café", hex: "#3B1D11" }, { name: "Off-white", hex: "#F6F5F3" }, { name: "Bege quente", hex: "#D9C8B8" }, { name: "Marrom médio", hex: "#75513F" }], typography: "Playfair Display · Montserrat", tags: ["Logotipo e versões", "Paleta cromática"], pages: [], cover_index: 0, published: true, sort_order: 1 },
      { id: "demo-ana", slug: "ana-clara-alves", legacy_key: "ana", name: "Ana Clara Alves", category: "Identidade visual · Psicóloga", slogan: "Acolhimento · confiança · leveza", description: "Acolhimento, transformação e desenvolvimento humano.", palette: [{ name: "", hex: "#D4A373" }, { name: "", hex: "#A28DA2" }, { name: "", hex: "#6B8F80" }], typography: "Aref Ruqaa Ink · DM Sans", tags: ["Logotipo e versões", "Paleta de cores"], pages: [], cover_index: 0, published: true, sort_order: 2 },
    ];
    setDirty(false, "Modo de teste local");
    return;
  }
  const [contentResult, identitiesResult] = await Promise.all([
    sb.from("portfolio_content").select("draft_data,published_data,version,updated_at,published_at").eq("id", "principal").maybeSingle(),
    sb.from("portfolio_identities").select("*").order("sort_order").order("created_at"),
  ]);
  if (contentResult.error || identitiesResult.error) {
    backendReady = false;
    identities = [];
    setDirty(false, "Banco ainda não instalado");
    return;
  }
  backendReady = true;
  if (contentResult.data?.draft_data) content = contentResult.data.draft_data;
  identities = identitiesResult.data || [];
  selectedIdentityId = identities[0]?.id || null;
  setDirty(false, "Tudo salvo");
}

async function saveDraft(publish = false) {
  const errors = validateContent(content);
  if (errors.length) throw new Error(errors.join(" "));
  if (DEMO) {
    localStorage.setItem("portfolio-admin-demo", JSON.stringify(content));
    setDirty(false, publish ? "Publicado no teste local" : "Rascunho salvo no teste");
    return;
  }
  if (!backendReady) throw new Error("O banco do painel ainda não está instalado. Rode o SQL de instalação primeiro.");
  const payload = {
    id: "principal",
    draft_data: content,
    updated_at: new Date().toISOString(),
  };
  if (publish) {
    payload.published_data = content;
    payload.published_at = new Date().toISOString();
  }
  const { error } = await sb.from("portfolio_content").upsert(payload);
  if (error) throw error;
  setDirty(false, publish ? "Conteúdo publicado" : "Rascunho salvo");
}

async function saveIdentity(identity) {
  if (DEMO) return identity;
  if (!backendReady) throw new Error("O banco do painel ainda não está instalado.");
  const payload = {
    id: identity.id,
    slug: slugify(identity.slug || identity.name),
    legacy_key: identity.legacy_key || null,
    name: identity.name,
    category: identity.category || "Identidade visual",
    slogan: identity.slogan || "",
    description: identity.description || "",
    palette: normalizePalette(identity.palette),
    typography: identity.typography || "",
    tags: identity.tags || [],
    pages: identity.pages || [],
    cover_index: identity.cover_index || 0,
    pdf_path: identity.pdf_path || null,
    source_filename: identity.source_filename || null,
    published: Boolean(identity.published),
    sort_order: identity.sort_order || 0,
    updated_at: new Date().toISOString(),
    published_at: identity.published_at || null,
  };
  const { data, error } = await sb.from("portfolio_identities")
    .upsert(payload).select().single();
  if (error) throw error;
  Object.assign(identity, data);
  return identity;
}

async function deleteIdentity(identity) {
  if (DEMO) return;
  const publicPaths = (identity.pages || []).flatMap((p) => [p.path, p.thumbPath]).filter(Boolean);
  if (publicPaths.length) await sb.storage.from("portfolio-public").remove(publicPaths);
  if (identity.pdf_path) await sb.storage.from("portfolio-private").remove([identity.pdf_path]);
  const { error } = await sb.from("portfolio_identities").delete().eq("id", identity.id);
  if (error) throw error;
}

function showError(error) {
  console.error(error);
  message(error?.message || "Algo não saiu como esperado. Tente de novo.", "error");
  setPdfProgress(0, "");
  const progress = $("pdf-progress");
  if (progress) progress.hidden = true;
}

async function enterApp() {
  $("login").hidden = true;
  $("app").hidden = false;
  await loadData();
  render();
}

function loginError(text, ok = false) {
  const el = $("login-error");
  el.textContent = text;
  el.className = "message " + (ok ? "success" : "error");
  el.hidden = !text;
}

async function handleLogin(event) {
  event.preventDefault();
  const email = $("login-email").value.trim().toLowerCase();
  const password = $("login-password").value;
  $("login-submit").disabled = true;
  try {
    if (loginMode === "recuperar") {
      const confirm = $("login-confirm").value;
      if (email !== LOGIN_EMAIL) throw new Error("Esse e-mail não é o e-mail de login do painel.");
      if (password.length < 6) throw new Error("A senha nova precisa de pelo menos 6 caracteres.");
      if (password !== confirm) throw new Error("As senhas não conferem.");
      const response = await fetch(`${SB_URL}/functions/v1/central-redefinir-senha`, {
        method: "POST",
        headers: { apikey: SB_KEY, Authorization: `Bearer ${SB_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha: password }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.ok === false) throw new Error(result.erro || "Não consegui trocar a senha agora.");
    }
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw error;
    if ((data.user?.email || "").toLowerCase() !== LOGIN_EMAIL) {
      await sb.auth.signOut();
      throw new Error("Este login não tem acesso ao painel do portfólio.");
    }
    session = data.session;
    await enterApp();
  } catch (error) {
    loginError(error.message || "Não consegui entrar.");
  } finally {
    $("login-submit").disabled = false;
  }
}

$("login-form").addEventListener("submit", handleLogin);
$("login-forgot").addEventListener("click", () => {
  loginMode = loginMode === "entrar" ? "recuperar" : "entrar";
  const recovering = loginMode === "recuperar";
  $("login-password-label").textContent = recovering ? "Senha nova" : "Senha";
  $("login-password").autocomplete = recovering ? "new-password" : "current-password";
  $("login-confirm-wrap").hidden = !recovering;
  $("login-help").hidden = !recovering;
  $("login-submit").textContent = recovering ? "Salvar senha nova e entrar" : "Entrar no painel";
  $("login-forgot").textContent = recovering ? "Voltar para entrar" : "Esqueci minha senha";
  loginError("");
});
$("logout").addEventListener("click", async () => {
  if (!DEMO) await sb.auth.signOut();
  location.reload();
});
$("save-draft").addEventListener("click", async () => {
  try { await saveDraft(false); message("Rascunho salvo. O site público ainda não mudou.", "success"); }
  catch (error) { showError(error); }
});
$("publish-content").addEventListener("click", async () => {
  if (!confirm("Publicar este conteúdo no portfólio agora?")) return;
  try { await saveDraft(true); message("Conteúdo publicado no portfólio.", "success"); }
  catch (error) { showError(error); }
});
$("preview-close").addEventListener("click", () => $("identity-preview").close());
window.addEventListener("beforeunload", (event) => {
  if (!dirty) return;
  event.preventDefault();
  event.returnValue = "";
});

(async function init() {
  if (DEMO) {
    await enterApp();
    message("Modo de teste local: nada é enviado ao Supabase.", "warning");
    return;
  }
  const { data } = await sb.auth.getSession();
  session = data.session;
  if (session && (session.user?.email || "").toLowerCase() === LOGIN_EMAIL) await enterApp();
})();
