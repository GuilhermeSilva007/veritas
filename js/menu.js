const menuToggle = document.querySelector(".menu-toggle");
const navegacao = document.querySelector("header nav");
const submenus = document.querySelectorAll(".submenu-toggle");

menuToggle.addEventListener("click", () => {
  const aberto = navegacao.classList.toggle("ativo");

  menuToggle.setAttribute("aria-expanded", aberto);
  menuToggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
});

submenus.forEach((botao) => {
  botao.addEventListener("click", () => {
    const item = botao.parentElement;
    const aberto = item.classList.toggle("aberto");

    botao.setAttribute("aria-expanded", aberto);
  });
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 1200) {
    navegacao.classList.remove("ativo");

    menuToggle.setAttribute("aria-expanded", "false");

    document.querySelectorAll(".item-submenu").forEach((item) => {
      item.classList.remove("aberto");
      item
        .querySelector(".submenu-toggle")
        .setAttribute("aria-expanded", "false");
    });
  }
});

/*
teste 