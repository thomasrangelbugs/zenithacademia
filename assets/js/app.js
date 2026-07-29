(() => {
  "use strict";

  const root = document.documentElement;
  const header = document.querySelector(".site-header");
  const progress = document.querySelector("#progressBar");
  const fab = document.querySelector(".whatsapp-fab");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updateScroll() {
    const max = root.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    if (progress) progress.style.transform = `scaleX(${ratio})`;
    header?.classList.toggle("scrolled", window.scrollY > 20);
    fab?.classList.toggle("visible", window.scrollY > 520);
    if (!reduceMotion) root.style.setProperty("--hero-shift", `${Math.min(window.scrollY * .12, 90)}px`);
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateScroll();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener("resize", updateScroll, { passive: true });
  updateScroll();

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  function closeMenu() {
    menuButton?.setAttribute("aria-expanded", "false");
    nav?.classList.remove("open");
    document.body.classList.remove("menu-open");
  }
  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    nav?.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: "0px 0px -40px" });
    reveals.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`;
      revealObserver.observe(item);
    });
  } else {
    reveals.forEach(item => item.classList.add("in-view"));
  }

  const sectionLinks = [...document.querySelectorAll(".site-nav a[href^='#']")];
  const sections = [...document.querySelectorAll("[data-section][id]")];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach(link => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    sections.forEach(section => sectionObserver.observe(section));
  }

  const modalityData = {
    musculacao: {
      title: "Musculação",
      number: "01",
      tag: "Força • Condicionamento • Evolução",
      description: "Treino estruturado para ganhar força, melhorar o condicionamento e alcançar resultados com orientação.",
      image: "assets/img/modalidade-musculacao.jpg",
      alt: "Aluno realizando agachamento orientado por um treinador"
    },
    bodycombat: {
      title: "Bodycombat",
      number: "02",
      tag: "Cardio • Energia • Artes marciais",
      description: "Cardio intenso inspirado em artes marciais, sem contato, para liberar energia e elevar o condicionamento.",
      image: "assets/img/modalidade-bodycombat.jpg",
      alt: "Grupo praticando movimentos de artes marciais em uma aula de Bodycombat"
    },
    bodypump: {
      title: "Bodypump",
      number: "03",
      tag: "Força • Ritmo • Corpo inteiro",
      description: "Barra, anilhas e música em um treino completo para fortalecer, definir e manter a motivação.",
      image: "assets/img/modalidade-bodypump.jpg",
      alt: "Grupo treinando agachamento com barras em uma aula de Bodypump"
    },
    bodybalance: {
      title: "Bodybalance",
      number: "04",
      tag: "Mobilidade • Equilíbrio • Bem-estar",
      description: "Movimentos inspirados em yoga, tai chi e pilates para melhorar postura, equilíbrio e consciência corporal.",
      image: "assets/img/modalidade-bodybalance.jpg",
      alt: "Grupo praticando equilíbrio e mobilidade em uma aula de Bodybalance"
    },
    powerjump: {
      title: "Powerjump",
      number: "05",
      tag: "Cardio • Diversão • Intensidade",
      description: "Coreografias no mini-trampolim para aumentar o gasto energético com uma aula dinâmica e contagiante.",
      image: "assets/img/modalidade-powerjump.jpg",
      alt: "Grupo realizando uma aula de Powerjump em mini-trampolins"
    },
    funcional: {
      title: "Funcional & Dance",
      number: "06",
      tag: "Movimento • Performance • Comunidade",
      description: "Aulas variadas para desenvolver capacidades físicas, movimentar o corpo e treinar em grupo.",
      image: "assets/img/modalidade-funcional-dance.jpg",
      alt: "Grupo realizando movimentos coordenados em uma aula funcional e de dança"
    }
  };

  const modalityCard = document.querySelector("#modalityCard");
  const modalityImage = document.querySelector("#modalityImage");
  const modalityFrontTitle = document.querySelector("#modalityFrontTitle");
  const modalityTitle = document.querySelector("#modalityTitle");
  const modalityTag = document.querySelector("#modalityTag");
  const modalityDescription = document.querySelector("#modalityDescription");
  const modalityNumber = document.querySelector(".modality-back-top span");
  const modalityFrontFlip = document.querySelector('[data-flip="details"]');
  const modalityBackFlip = document.querySelector('[data-flip="image"]');
  const modalityCta = document.querySelector("#modalityCta");
  const modalityHover = window.matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine)");

  function setCardFlipped(flipped) {
    modalityCard?.classList.toggle("is-flipped", flipped);
    modalityCard?.setAttribute("aria-label", `${modalityTitle?.textContent || "Modalidade"}. ${flipped ? "Detalhes visíveis. Pressione Enter para voltar à imagem." : "Pressione Enter para ver os detalhes."}`);
    modalityFrontFlip?.setAttribute("aria-expanded", String(flipped));
    if (modalityFrontFlip) modalityFrontFlip.tabIndex = flipped ? -1 : 0;
    if (modalityBackFlip) modalityBackFlip.tabIndex = flipped ? 0 : -1;
    if (modalityCta) modalityCta.tabIndex = flipped ? 0 : -1;
  }

  modalityCard?.addEventListener("click", event => {
    if (event.target.closest("a, button")) return;
    if (modalityHover.matches) return;
    setCardFlipped(!modalityCard.classList.contains("is-flipped"));
  });
  modalityCard?.addEventListener("keydown", event => {
    if (event.target !== modalityCard || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    setCardFlipped(!modalityCard.classList.contains("is-flipped"));
  });
  modalityCard?.addEventListener("mouseenter", () => {
    if (modalityHover.matches) setCardFlipped(true);
  });
  modalityCard?.addEventListener("mouseleave", () => {
    if (modalityHover.matches) setCardFlipped(false);
  });
  modalityFrontFlip?.addEventListener("click", () => setCardFlipped(true));
  modalityBackFlip?.addEventListener("click", () => setCardFlipped(false));
  modalityCta?.addEventListener("click", event => {
    event.stopPropagation();
  });

  document.querySelectorAll(".modality-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      const data = modalityData[tab.dataset.modality];
      if (!data) return;
      setCardFlipped(false);
      document.querySelectorAll(".modality-tab").forEach(item => {
        const active = item === tab;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });
      modalityImage?.classList.add("changing");
      window.setTimeout(() => {
        if (modalityImage) {
          modalityImage.src = data.image;
          modalityImage.alt = data.alt;
          modalityImage.classList.remove("changing");
        }
      }, 160);
      if (modalityFrontTitle) modalityFrontTitle.textContent = data.title;
      if (modalityTitle) modalityTitle.textContent = data.title;
      if (modalityTag) modalityTag.textContent = data.tag;
      if (modalityDescription) modalityDescription.textContent = data.description;
      if (modalityNumber) modalityNumber.textContent = data.number;
      if (modalityCta) {
        modalityCta.href = `https://wa.me/5551990164661?text=${encodeURIComponent(`Olá! Quero experimentar ${data.title} na Zenith.`)}`;
      }
      if (window.innerWidth <= 760) {
        window.setTimeout(() => {
          modalityCard?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
        }, 180);
      }
    });
  });

  const schedules = {
    segunda: [["19:00", "BODYCOMBAT", ""], ["20:00", "POWERJUMP", ""]],
    terca: [["18:15", "BODYPUMP", ""], ["19:00", "BODYPUMP", ""]],
    quarta: [["18:15", "FUNCIONAL", ""], ["19:00", "POWERJUMP", ""]],
    quinta: [["12:00", "BODYPUMP", ""], ["19:00", "BODYBALANCE", ""]],
    sexta: [["19:00", "BODYPUMP HEAVY", ""]]
  };
  const scheduleList = document.querySelector("#scheduleList");
  function renderSchedule(day) {
    if (!scheduleList) return;
    scheduleList.innerHTML = schedules[day].map((item, index) =>
      `<div class="schedule-row" style="animation-delay:${index * 45}ms"><time>${item[0]}</time><strong>${item[1]}</strong><span>${item[2]}</span></div>`
    ).join("");
  }
  document.querySelectorAll(".day-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".day-tab").forEach(item => {
        const active = item === tab;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });
      renderSchedule(tab.dataset.day);
    });
  });
  renderSchedule("segunda");

  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = document.querySelector("#lightboxImage");
  document.querySelectorAll("[data-gallery]").forEach(item => {
    item.addEventListener("click", () => {
      if (!lightbox || !lightboxImage) return;
      lightboxImage.src = item.dataset.gallery;
      lightboxImage.alt = item.querySelector("img")?.alt || "Imagem ampliada da Zenith";
      if (typeof lightbox.showModal === "function") lightbox.showModal();
    });
  });
  document.querySelector(".lightbox-close")?.addEventListener("click", () => lightbox?.close());
  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) lightbox.close();
  });

  const year = document.querySelector("#currentYear");
  if (year) year.textContent = String(new Date().getFullYear());
})();
