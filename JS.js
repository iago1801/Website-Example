// Patinhas Felizes — funcionalidades sem banco de dados.
// Configure o WhatsApp abaixo: somente números, com 55 + DDD + telefone.
const WHATSAPP = ""; // Exemplo: "5511999999999"

document.addEventListener("DOMContentLoaded", () => {
  const toast = document.getElementById("aviso");
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.getElementById("menu-principal");
  let toastTimer;

  // Ano automático no rodapé.
  const year = document.getElementById("ano-atual");
  if (year) year.textContent = new Date().getFullYear();

  // Alternância entre tema claro e escuro. A preferência fica salva neste navegador.
  const themeButton = document.querySelector(".theme-toggle");
  const themeIcon = themeButton?.querySelector(".theme-icon");
  const themeLabel = themeButton?.querySelector(".theme-label");
  const themeMeta = document.getElementById("theme-color-meta");
  const applyTheme = theme => {
    const dark = theme === "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    if (themeButton) {
      themeButton.setAttribute("aria-pressed", String(dark));
      themeButton.setAttribute("aria-label", dark ? "Ativar modo claro" : "Ativar modo escuro");
    }
    if (themeIcon) themeIcon.textContent = dark ? "☀" : "☾";
    if (themeLabel) themeLabel.textContent = dark ? "Modo claro" : "Modo escuro";
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#171e18" : "#f8f4eb");
  };
  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("patinhas-theme") || "light"; } catch (_) {}
  applyTheme(savedTheme === "dark" ? "dark" : "light");
  themeButton?.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try { localStorage.setItem("patinhas-theme", nextTheme); } catch (_) {}
  });

  // Menu mobile acessível.
  const closeMenu = () => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 680) closeMenu();
    });
  }

  // Links de contato: abrem o WhatsApp quando o número estiver configurado.
  document.querySelectorAll("[data-zap]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      const message = link.dataset.zap || "Olá! Vim pelo site Patinhas Felizes.";
      const number = String(WHATSAPP).replace(/\D/g, "");
      if (number.length >= 12 && number.length <= 13) {
        const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank", "noopener,noreferrer");
      } else {
        showToast("O WhatsApp ainda não foi configurado. Edite a constante WHATSAPP no arquivo JS.js.");
      }
    });
  });

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { toast.hidden = true; }, 4500);
  }

  // Seletor de porte e preços ilustrativos.
  const sizeButtons = document.querySelectorAll(".size-selector button");
  const bathPrice = document.getElementById("valor-banho");
  const groomPrice = document.getElementById("valor-tosa");
  const selectedSize = document.getElementById("porte-atual");
  const sizeBooking = document.getElementById("agendar-porte");
  const titleCase = value => value.charAt(0).toUpperCase() + value.slice(1);

  sizeButtons.forEach(button => {
    button.addEventListener("click", () => {
      sizeButtons.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
      const size = button.dataset.size;
      if (bathPrice) bathPrice.textContent = `R$ ${button.dataset.bath}`;
      if (groomPrice) groomPrice.textContent = `R$ ${button.dataset.groom}`;
      if (selectedSize) selectedSize.textContent = titleCase(size);
      if (sizeBooking) {
        sizeBooking.dataset.zap = `Olá! Quero agendar para um pet de porte ${size}. Poderiam confirmar os valores e horários?`;
      }
    });
  });

  // Comparador antes/depois: funciona com mouse, toque e teclado.
  const range = document.getElementById("controle-comparacao");
  const comparison = document.getElementById("comparacao");
  if (range && comparison) {
    const updateComparison = () => comparison.style.setProperty("--split", `${range.value}%`);
    range.addEventListener("input", updateComparison);
    updateComparison();
  }
});
