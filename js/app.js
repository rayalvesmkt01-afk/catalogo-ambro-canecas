(function () {
  const categoriasEl = document.getElementById("categorias");
  const galeriaEl = document.getElementById("galeria");
  const vazioEl = document.getElementById("vazio");
  const lightboxEl = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCodigo = document.getElementById("lightbox-codigo");
  const lightboxFechar = document.getElementById("lightbox-fechar");

  let categoriaAtiva = "todos";

  function renderCategorias() {
    const botoes = [{ id: "todos", nome: "Todos" }, ...CATEGORIAS];

    categoriasEl.innerHTML = "";
    botoes.forEach(({ id, nome }) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "categoria-botao" + (id === categoriaAtiva ? " ativa" : "");
      botao.textContent = nome;
      botao.addEventListener("click", () => {
        categoriaAtiva = id;
        renderCategorias();
        renderGaleria();
      });
      categoriasEl.appendChild(botao);
    });
  }

  function renderGaleria() {
    const artes =
      categoriaAtiva === "todos"
        ? ARTES
        : ARTES.filter((arte) => arte.categoria === categoriaAtiva);

    galeriaEl.innerHTML = "";
    vazioEl.hidden = artes.length > 0;

    artes.forEach((arte) => {
      const cartao = document.createElement("button");
      cartao.type = "button";
      cartao.className = "cartao";
      cartao.setAttribute("aria-label", "Ampliar arte " + arte.codigo);

      const foto = document.createElement("div");
      foto.className = "cartao-foto";
      const img = document.createElement("img");
      img.src = arte.imagem;
      img.alt = arte.codigo;
      img.loading = "lazy";
      foto.appendChild(img);

      const codigo = document.createElement("div");
      codigo.className = "cartao-codigo";
      codigo.textContent = arte.codigo;

      cartao.appendChild(foto);
      cartao.appendChild(codigo);
      cartao.addEventListener("click", () => abrirLightbox(arte));

      galeriaEl.appendChild(cartao);
    });
  }

  function abrirLightbox(arte) {
    lightboxImg.src = arte.imagem;
    lightboxImg.alt = arte.codigo;
    lightboxCodigo.textContent = arte.codigo;
    lightboxEl.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function fecharLightbox() {
    lightboxEl.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  lightboxFechar.addEventListener("click", fecharLightbox);
  lightboxEl.addEventListener("click", (evento) => {
    if (evento.target === lightboxEl) fecharLightbox();
  });
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && !lightboxEl.hidden) fecharLightbox();
  });

  renderCategorias();
  renderGaleria();
})();
