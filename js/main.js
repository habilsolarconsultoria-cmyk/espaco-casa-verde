/* ═══════════════════════════════════════════════════════════════
   ESPAÇO CASA VERDE — Interações
   - Preloader
   - Header com estado de scroll + link ativo
   - Menu mobile
   - Animações de entrada (IntersectionObserver)
   - Lightbox da galeria (teclado + gestos)
   - Ano do rodapé
   ═══════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ── Preloader ─────────────────────────────────────────────── */
  const preloader = $("#preloader");
  const hidePreloader = () => preloader && preloader.classList.add("is-done");

  if (document.readyState === "complete") {
    hidePreloader();
  } else {
    window.addEventListener("load", hidePreloader);
    // salvaguarda: nunca prende a página
    setTimeout(hidePreloader, 2600);
  }

  /* ── Header: estado de scroll + link ativo ─────────────────── */
  const header = $("#header");
  const navLinks = $$(".nav__link");
  const sections = navLinks
    .map((l) => $(l.getAttribute("href")))
    .filter(Boolean);

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // destaque do link ativo conforme a seção visível
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = "#" + entry.target.id;
        navLinks.forEach((l) =>
          l.classList.toggle("is-active", l.getAttribute("href") === id)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  /* ── Menu mobile ───────────────────────────────────────────── */
  const navToggle = $("#navToggle");
  const mobileMenu = $("#mobileMenu");

  const setMenu = (open) => {
    navToggle.classList.toggle("is-open", open);
    mobileMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("no-scroll", open);
  };

  navToggle.addEventListener("click", () =>
    setMenu(!mobileMenu.classList.contains("is-open"))
  );
  $$(".mobile-menu__link", mobileMenu).forEach((link) =>
    link.addEventListener("click", () => setMenu(false))
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu.classList.contains("is-open")) {
      setMenu(false);
    }
  });

  /* ── Animações de entrada ──────────────────────────────────── */
  const revealEls = $$(".reveal");
  const showAll = () => revealEls.forEach((el) => el.classList.add("is-visible"));

  if (!("IntersectionObserver" in window)) {
    // Navegadores sem suporte: mostra tudo imediatamente.
    showAll();
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    // Rede de segurança: se algo ainda estiver oculto após a leitura,
    // revela os itens que já estão na área visível (evita conteúdo preso).
    window.addEventListener("load", () => {
      revealEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          el.classList.add("is-visible");
          revealObserver.unobserve(el);
        }
      });
    });
  }

  /* ── Lightbox da galeria ───────────────────────────────────── */
  const lightbox = $("#lightbox");
  const lbImg = $("#lbImg");
  const lbCaption = $("#lbCaption");
  const lbCounter = $("#lbCounter");
  const items = $$(".g-item");
  let current = 0;
  let lastFocus = null;

  const render = (i) => {
    current = (i + items.length) % items.length;
    const img = $("img", items[current]);
    const cap = $("figcaption span", items[current]);
    lbImg.src = img.dataset.full || img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = cap ? cap.textContent : "";
    lbCounter.textContent = `${current + 1} / ${items.length}`;
  };

  const openLightbox = (i) => {
    lastFocus = document.activeElement;
    render(i);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    $("#lbClose").focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  };

  items.forEach((item, i) => {
    item.addEventListener("click", () => openLightbox(i));
    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(i);
      }
    });
  });

  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbPrev").addEventListener("click", () => render(current - 1));
  $("#lbNext").addEventListener("click", () => render(current + 1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") render(current - 1);
    if (e.key === "ArrowRight") render(current + 1);
  });

  // gestos de swipe no mobile
  let touchX = null;
  lightbox.addEventListener("touchstart", (e) => {
    touchX = e.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) render(current + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  /* ── Ano do rodapé ─────────────────────────────────────────── */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
})();