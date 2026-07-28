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
      tag: "Força • Condicionamento • Evolução",
      description: "Treino estruturado para ganhar força, melhorar o condicionamento e alcançar resultados com orientação.",
      image: "assets/img/galeria2.jpg",
      alt: "Área de musculação da Zenith"
    },
    bodycombat: {
      title: "Bodycombat",
      tag: "Cardio • Energia • Artes marciais",
      description: "Cardio intenso inspirado em artes marciais, sem contato, para liberar energia e elevar o condicionamento.",
      image: "assets/img/galeria3.jpg",
      alt: "Ambiente de treino da Zenith"
    },
    bodypump: {
      title: "Bodypump",
      tag: "Força • Ritmo • Corpo inteiro",
      description: "Barra, anilhas e música em um treino completo para fortalecer, definir e manter a motivação.",
      image: "assets/img/galeria2.jpg",
      alt: "Equipamentos para treino de força"
    },
    bodybalance: {
      title: "Bodybalance",
      tag: "Mobilidade • Equilíbrio • Bem-estar",
      description: "Movimentos inspirados em yoga, tai chi e pilates para melhorar postura, equilíbrio e consciência corporal.",
      image: "assets/img/galeria1.jpg",
      alt: "Espaço interno da Zenith"
    },
    powerjump: {
      title: "Powerjump",
      tag: "Cardio • Diversão • Intensidade",
      description: "Coreografias no mini-trampolim para aumentar o gasto energético com uma aula dinâmica e contagiante.",
      image: "assets/img/galeria4.jpg",
      alt: "Unidade da Zenith Academia"
    },
    funcional: {
      title: "Funcional & Dance",
      tag: "Movimento • Performance • Comunidade",
      description: "Aulas variadas para desenvolver capacidades físicas, movimentar o corpo e treinar em grupo.",
      image: "assets/img/galeria3.jpg",
      alt: "Ambiente Zenith para aulas coletivas"
    }
  };

  const modalityImage = document.querySelector("#modalityImage");
  const modalityTitle = document.querySelector("#modalityTitle");
  const modalityTag = document.querySelector("#modalityTag");
  const modalityDescription = document.querySelector("#modalityDescription");
  document.querySelectorAll(".modality-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      const data = modalityData[tab.dataset.modality];
      if (!data) return;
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
      if (modalityTitle) modalityTitle.textContent = data.title;
      if (modalityTag) modalityTag.textContent = data.tag;
      if (modalityDescription) modalityDescription.textContent = data.description;
    });
  });

  const schedules = {
    segunda: [["19:00", "BODYCOMBAT", "60 min"], ["20:00", "POWERJUMP", "45 min"]],
    terca: [["12:00", "POWERJUMP", "30 min"], ["12:30", "BODYCOMBAT", "30 min"], ["18:15", "BODYPUMP", "45 min"], ["19:00", "BODYPUMP", "45 min"], ["20:00", "DANCE HITS", ""]],
    quarta: [["12:00", "FUNCIONAL", ""], ["19:00", "FUNCIONAL", ""], ["20:00", "BODYBALANCE", ""]],
    quinta: [["12:00", "BODYPUMP", "30 min"], ["19:00", "POWERJUMP", "60 min"], ["20:00", "BODYCOMBAT", "45 min"]],
    sexta: [["12:00", "BODYBALANCE", ""], ["19:00", "BODYPUMP", ""]]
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
