(() => {
  const $ = (s) => document.querySelector(s);

  function criar(tag, props = {}, ...filhos) {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...filhos);
    return el;
  }

  const CATEGORIAS = { residencial: "Residencial", interiores: "Interiores", comercial: "Comercial" };
  const movimentoReduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Menu */

  const menu = $("#menu");
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a") && menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });

  /* Comparador traço / obra */
  function ligarComparador(caixa) {
    const controle = caixa.querySelector("input");
    const mover = () => caixa.style.setProperty("--corte", controle.value + "%");
    controle.addEventListener("input", mover);
    mover();
    return controle;
  }

  const hero = $(".hero-cena");
  const controleHero = ligarComparador(hero);

  // Na abertura, o desenho "vira" obra uma única vez.
  if (!movimentoReduzido) {
    const fim = Number(controleHero.value);
    const inicio = performance.now();
    let interrompido = false;
    const parar = () => { interrompido = true; };
    controleHero.addEventListener("pointerdown", parar, { once: true });
    controleHero.addEventListener("keydown", parar, { once: true });
    hero.style.setProperty("--corte", "100%");
    const passo = (agora) => {
      if (interrompido) return;
      const t = Math.min(1, Math.max(0, (agora - inicio - 500) / 1800));
      const suave = 1 - Math.pow(1 - t, 4);
      hero.style.setProperty("--corte", 100 + (fim - 100) * suave + "%");
      if (t < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }

  /* Projetos */
  const lista = $("#lista-projetos");
  let visiveis = PROJETOS.slice();

  function cartao(p) {
    const quadro = criar("span", { className: "projeto-quadro" },
      criar("img", { src: p.imagem, alt: "", loading: "lazy", width: 1600, height: 1000 }));
    if (p.traco) quadro.append(criar("img", { src: p.traco, alt: "", loading: "lazy", className: "traco" }));

    const detalhe = [CATEGORIAS[p.categoria], p.selo].filter(Boolean).join(", ");
    const botao = criar("button", { type: "button", className: "projeto" },
      quadro,
      criar("h3", { textContent: p.titulo }),
      criar("span", { className: "projeto-linha" },
        criar("span", { textContent: p.resumo }),
        criar("span", { textContent: detalhe })));
    botao.addEventListener("click", () => abrir(p));
    return criar("div", { className: "col-md-6" }, botao);
  }

  function mostrar(filtro) {
    visiveis = PROJETOS.filter((p) => filtro === "todos" || p.categoria === filtro);
    lista.replaceChildren(...visiveis.map(cartao));
  }

  document.querySelectorAll("[data-filtro]").forEach((b, _, todos) => {
    b.addEventListener("click", () => {
      todos.forEach((x) => {
        x.classList.toggle("ativo", x === b);
        x.setAttribute("aria-pressed", String(x === b));
      });
      mostrar(b.dataset.filtro);
      $("#aviso-filtro").textContent = visiveis.length + " projetos exibidos";
    });
  });
  mostrar("todos");

  /* Modal do projeto */
  const elModal = $("#modal-projeto");
  const modal = new bootstrap.Modal(elModal);
  let atual = null;
  let irAoContato = false;

  function preencher(p) {
    atual = p;
    $("#modal-titulo").textContent = p.titulo;
    $("#modal-texto").textContent = p.texto;
    $("#modal-ambientes").textContent = p.ambientes;
    $("#modal-materiais").textContent = p.materiais;

    const alt = `${p.titulo}: ${p.resumo}`;
    if (p.traco) {
      const caixa = criar("div", { className: "comparador" },
        criar("img", { src: p.imagem, alt }),
        criar("img", { src: p.traco, alt: "", className: "comparador-traco" }),
        criar("span", { className: "comparador-linha" }),
        criar("input", { type: "range", min: 0, max: 100, value: 35, ariaLabel: "Comparar o desenho com a obra pronta" }));
      $("#modal-imagem").replaceChildren(caixa);
      ligarComparador(caixa);
    } else {
      $("#modal-imagem").replaceChildren(criar("img", { className: "modal-foto", src: p.imagem, alt }));
    }
    $(".modal-body").scrollTop = 0;
  }

  function abrir(p) {
    preencher(p);
    modal.show();
  }

  const andar = (n) => preencher(visiveis[(visiveis.indexOf(atual) + n + visiveis.length) % visiveis.length]);
  $("#anterior").addEventListener("click", () => andar(-1));
  $("#proximo").addEventListener("click", () => andar(1));

  $("#quero").addEventListener("click", () => {
    irAoContato = true;
    modal.hide();
  });
  elModal.addEventListener("hidden.bs.modal", () => {
    if (!irAoContato) return;
    irAoContato = false;
    const tipos = { residencial: "Projeto residencial", interiores: "Interiores", comercial: "Espaço comercial" };
    $("#tipo").value = tipos[atual.categoria] || "";
    $("#tipo").classList.remove("is-invalid");
    // Não apaga o que a pessoa já escreveu.
    const msg = $("#mensagem");
    if (!msg.value.trim()) msg.value = `Gostei do projeto ${atual.titulo} e quero algo nessa linha. `;
    // Depois que o Bootstrap devolve o foco ao cartão.
    setTimeout(() => {
      $("#contato").scrollIntoView();
      $("#nome").focus({ preventScroll: true });
    }, 50);
  });

  /* Contatos */
  const zap = CONTATO.whatsapp.replace(/\D/g, "");
  const linkZap = (texto) => `https://wa.me/${zap}?text=${encodeURIComponent(texto)}`;

  function formatarFone(n) {
    const m = n.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
    return m ? `(${m[1]}) ${m[2]}-${m[3]}` : "+" + n;
  }

  function linhaContato(rotulo, texto, href) {
    const dd = criar("dd");
    if (!texto) dd.append(criar("span", { className: "falta", textContent: "[a preencher]" }));
    else if (href) {
      const a = criar("a", { href, textContent: texto });
      if (href.startsWith("https")) Object.assign(a, { target: "_blank", rel: "noopener" });
      dd.append(a);
    } else dd.textContent = texto;
    return criar("div", {}, criar("dt", { textContent: rotulo }), dd);
  }

  const ola = "Olá, Luis! Vi seu portfólio e quero conversar sobre um projeto.";
  $("#contatos").append(
    linhaContato("WhatsApp", zap && formatarFone(zap), linkZap(ola)),
    linhaContato("E-mail", CONTATO.email, "mailto:" + CONTATO.email),
    linhaContato("Instagram", CONTATO.instagram && "@" + CONTATO.instagram, "https://www.instagram.com/" + CONTATO.instagram),
    linhaContato("Cidade", CONTATO.cidade)
  );

  if (zap) {
    const f = $("#flutuante");
    f.href = linkZap(ola);
    f.hidden = false;
    // Some na seção de contato, para não cobrir o formulário.
    new IntersectionObserver(([e]) => { f.hidden = e.isIntersecting; }, { rootMargin: "0px 0px -20%" }).observe($("#contato"));
    $("#enviar").textContent = "Enviar pelo WhatsApp";
  } else if (CONTATO.email) {
    $("#enviar").textContent = "Enviar por e-mail";
  }

  /* Formulário: abre o WhatsApp (ou o e-mail) com a mensagem pronta */
  const form = $("#formulario");
  const campos = [...form.querySelectorAll("[required]")];
  const validar = (c) => {
    const ok = c.value.trim() !== "";
    c.classList.toggle("is-invalid", !ok);
    c.setAttribute("aria-invalid", String(!ok));
    return ok;
  };
  campos.forEach((c, i) => {
    const erro = c.parentElement.querySelector(".invalid-feedback");
    erro.id = "erro-" + i;
    c.setAttribute("aria-describedby", erro.id);
    c.addEventListener("input", () => { if (c.classList.contains("is-invalid")) validar(c); });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const retorno = $("#retorno");
    retorno.textContent = "";
    const errados = campos.filter((c) => !validar(c));
    if (errados.length) { errados[0].focus(); return; }

    const d = new FormData(form);
    const texto = [
      `Olá, Luis! Meu nome é ${d.get("nome").trim()}.`,
      `Tipo de projeto: ${d.get("tipo")}`,
      d.get("cidade").trim() ? `Cidade: ${d.get("cidade").trim()}` : null,
      "",
      d.get("mensagem").trim()
    ].filter((l) => l !== null).join("\n");

    if (zap) {
      window.open(linkZap(texto), "_blank", "noopener");
      retorno.textContent = "Sua mensagem está pronta no WhatsApp. Falta só tocar em enviar.";
    } else if (CONTATO.email) {
      location.href = `mailto:${CONTATO.email}?subject=${encodeURIComponent("Novo projeto: " + d.get("tipo"))}&body=${encodeURIComponent(texto.replace(/\n/g, "\r\n"))}`;
      retorno.textContent = "Sua mensagem está pronta no seu e-mail. Falta só enviar.";
    } else {
      retorno.textContent = "A mensagem não foi enviada: o contato ainda não foi configurado neste site.";
    }
  });

  /* Rodapé */
  $("#ano").textContent = new Date().getFullYear();
  if (CONTATO.cau) $("#rodape-cau").textContent = ", CAU " + CONTATO.cau;
})();
