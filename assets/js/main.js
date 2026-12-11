/* Navegacao acessivel, imagens alternativas e busca da equipe. */
"use strict";
document.documentElement.classList.add("js");

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
if (menu && nav) {
  const mobile = window.matchMedia("(max-width: 1000px)");
  menu.hidden = false;
  function setMenu(open, restoreFocus = false) {
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    if (restoreFocus) menu.focus();
  }
  menu.addEventListener("click", () =>
    setMenu(menu.getAttribute("aria-expanded") !== "true"),
  );
  nav.addEventListener("click", (event) => {
    if (mobile.matches && event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true")
      setMenu(false, true);
  });
  document.addEventListener("click", (event) => {
    if (
      mobile.matches &&
      menu.getAttribute("aria-expanded") === "true" &&
      !event.target.closest(".site-header")
    )
      setMenu(false);
  });
  mobile.addEventListener("change", () => setMenu(false));
}

// Mostra texto alternativo visual se o arquivo de imagem nao estiver disponivel.
document.querySelectorAll("[data-fallback-image]").forEach((img) => {
  const fallback = img.parentElement.querySelector("[data-image-fallback]");
  if (!fallback) return;
  function showFallback() {
    img.hidden = true;
    fallback.hidden = false;
  }
  img.addEventListener("error", showFallback, { once: true });
  if (img.complete && img.naturalWidth === 0) showFallback();
});

const search = document.querySelector("#team-search");
if (search) {
  const cards = [...document.querySelectorAll("[data-institution]")];
  const status = document.querySelector("#search-status");
  const category = document.querySelector("#team-category");
  const empty = document.querySelector("#empty-state");
  const normalize = (value) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  search.closest(".team-search").hidden = false;
  function filterTeam() {
    const terms = normalize(search.value).split(/\s+/).filter(Boolean);
    const selected = category?.value || "all";
    let members = 0;
    let institutions = 0;
    cards.forEach((card) => {
      const institution = normalize(
        `${card.querySelector(".institution-label").textContent} ${card.querySelector(".institution-title h2").textContent}`,
      );
      let visible = 0;
      card.querySelectorAll(".member").forEach((member) => {
        const combined = `${institution} ${normalize(member.querySelector(".member-name").textContent)} ${normalize(member.querySelector(".member-role")?.textContent || "")} ${normalize(member.querySelector(".member-category")?.textContent || "")}`;
        const match =
          (selected === "all" || member.dataset.category === selected) &&
          terms.every((term) => combined.includes(term));
        member.hidden = !match;
        if (match) visible++;
      });
      card.querySelectorAll("[data-member-group]").forEach((group) => {
        group.hidden = !group.querySelector(".member:not([hidden])");
      });
      card.hidden = visible === 0;
      card.querySelector(".institution-count").textContent =
        `${visible} ${visible === 1 ? "integrante" : "integrantes"}`;
      if (visible) institutions++;
      members += visible;
    });
    status.textContent = `${members} ${members === 1 ? "integrante" : "integrantes"} · ${institutions} ${institutions === 1 ? "instituição" : "instituições"}`;
    empty.hidden = members !== 0;
  }
  search.addEventListener("input", filterTeam);
  category?.addEventListener("change", filterTeam);
  filterTeam();
}
