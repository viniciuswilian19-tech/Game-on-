(function () {
  var FONE = "5516996273099";

  // Preços em reais. "p" = preço único, "p2" = [só garrafa, combo completo].
  var MENU = [
    { id: "gin", titulo: "Copos de Gin", itens: [
      { n: "Gin Eternity", p: 16.00 },
      { n: "Gin Beefeater", p: 35.00 },
      { n: "Gin Tanqueray", p: 40.00, d: "Sabores: Morango, Tropical, Laranja, Melância, Maçã Verde, Piscina" },
      { n: "Love", p: 29.99 }
    ]},
    { id: "whisky", titulo: "Copos de Whisky", itens: [
      { n: "Master Gold", p: 13.00 },
      { n: "Passport", p: 20.00 },
      { n: "Passport Mel", p: 22.00 },
      { n: "White Horse", p: 25.00 },
      { n: "Ballantines", p: 27.00 },
      { n: "Red Label", p: 28.00 },
      { n: "Jack nº 7", p: 33.00 },
      { n: "Jack Sabores", p: 36.00 }
    ], extras: { t: "Acréscimos", i: [
      { n: "Red Bull 250ml", p: 8.00 },
      { n: "Red Bull 355ml", p: 10.00 },
      { n: "Monster Sabores", p: 10.00 },
      { n: "Frutas", p: 2.00, d: "cada fruta" }
    ]}},
    { id: "gourmets", titulo: "Gourmets", itens: [
      { n: "Limão", p: 32.99 }, { n: "Morango", p: 32.99 }, { n: "Maracujá", p: 32.99 },
      { n: "Bis", p: 34.99 }, { n: "Negresco", p: 34.99 }, { n: "Paçoca", p: 34.99 },
      { n: "Doce Paçoca", p: 36.99 }, { n: "Doce Morango", p: 36.99 }, { n: "Morango Negro", p: 36.99 },
      { n: "Ouro Branco", p: 36.99 }, { n: "Suflair", p: 36.99 },
      { n: "Açaí Ninho", p: 42.00 }, { n: "Açaí Paçoca", p: 42.00 }
    ]},
    { id: "batidas", titulo: "Batidas", itens: [
      { n: "Pina Colada", p: 32.99 },
      { n: "Doce Cocada", p: 32.99 },
      { n: "Coco", p: 30.00 },
      { n: "Espanhola", p: 25.00, d: "Abacaxi, Morango, Maracujá" },
      { n: "Ballena", p: 34.99 },
      { n: "Smirnoff Ice", p: 30.00, d: "Limão, Morango, Abacaxi, Maracujá" }
    ]},
    { id: "licor43", titulo: "Licor 43", itens: [
      { n: "Whisky 43", p: 40.00, d: "Valor de acordo com o whisky escolhido (preço com White Horse)" },
      { n: "Lemon 43", p: 35.99 },
      { n: "Caipi 43", p: 42.00 },
      { n: "Passion", p: 45.00 }
    ]},
    { id: "vodka", titulo: "Vodka", itens: [
      { n: "Smirnoff", p: 20.00 },
      { n: "Absolut", p: 28.00 },
      { n: "Paraíso Tropical", p: 25.99 },
      { n: "Frutas Vermelhas", p: 18.00 },
      { n: "Big Apple", p: 18.00 }
    ], extras: { t: "Acréscimos", i: [
      { n: "Red Bull 250ml", p: 8.00 },
      { n: "Red Bull 355ml", p: 10.00 },
      { n: "Monster Sabores", p: 10.00 }
    ]}},
    { id: "tchay", titulo: "Tchay", itens: [
      { n: "Berry", p: 20.00 }, { n: "Mint", p: 20.00 }, { n: "Morango Cítrico", p: 20.00 }, { n: "Lagoa Azul", p: 20.00 },
      { n: "Beats Sense", p: 25.00 }, { n: "Beats Red Mix", p: 25.00 }, { n: "Beats Tropical", p: 25.00 }
    ]},
    { id: "doses", titulo: "Doses", itens: [
      { n: "Tequila", p: 10.00 },
      { n: "Campari", p: 12.00 },
      { n: "Licor 43", p: 25.00 },
      { n: "Ballena", p: 28.00 }
    ]},
    { id: "campari", titulo: "Campari", itens: [
      { n: "Tradicional", p: 28.00, d: "Suco de laranja e rodelas da fruta" },
      { n: "Campari 43", p: 35.00 },
      { n: "Sprits", p: 32.00 }
    ]},
    { id: "corote", titulo: "Drinks Corote", itens: [
      { n: "Pause", p: 10.00, d: "Lemon, Blue, Strawberry" },
      { n: "On", p: 18.00, d: "Abacaxi, Citrus, Blue, Danoninho" },
      { n: "Mar Negro", p: 15.00 },
      { n: "Bombeirinho", p: 15.00 },
      { n: "Chevette", p: 15.00 }
    ]},
    { id: "caipirinha", titulo: "Caipirinha", itens: [
      { n: "Limão", p: 20.00 }, { n: "Morango", p: 20.00 }, { n: "Maracujá", p: 20.00 },
      { n: "Abacaxi", p: 25.00 }, { n: "Amora", p: 25.00 },
      { n: "Dupla", p: 28.00 },
      { n: "Frutas Vermelhas", p: 32.00 },
      { n: "Whisky Sour", p: 30.00 }
    ], extras: { t: "Acréscimo", i: [ { n: "Leite condensado", p: 5.00 } ] }},
    { id: "caipile", titulo: "Caipilé", itens: [
      { n: "Limão", p: 28.00 }, { n: "Morango", p: 28.00 }, { n: "Maracujá", p: 28.00 }
    ]},
    { id: "caipikult", titulo: "Caipikult", itens: [
      { n: "Limão", p: 32.00 }, { n: "Morango", p: 32.00 }, { n: "Maracujá", p: 32.00 }
    ]},
    { id: "garrafas", titulo: "Garrafas e combos", obs: "Preço menor: somente a garrafa. Preço maior: combo completo com energético e 4 gelos.", itens: [
      { n: "Passport", p2: [80, 100] },
      { n: "White Horse", p2: [100, 120] },
      { n: "Ballantines", p2: [110, 130] },
      { n: "Red Label", p2: [115, 135] },
      { n: "Jack Daniel's", falta: true },
      { n: "Jack Sabores", falta: true },
      { n: "Jim Beam", p2: [150, 170] },
      { n: "Buchanas", p2: [210, 230] },
      { n: "Chivas", falta: true },
      { n: "Gin Askov", p2: [35, 55] },
      { n: "Gin Intencion", p2: [50, 70] },
      { n: "Gin Eternit", p2: [60, 80] },
      { n: "Gin Rock's", p2: [70, 90] },
      { n: "Gin Gordons", p2: [130, 150] },
      { n: "Licor 43", p: 170.00 },
      { n: "Licor 43 Chocolate", p: 210.00 },
      { n: "Ballena", p: 190.00 },
      { n: "Absolut", p2: [125, 145] },
      { n: "Campari", p: 85.00 },
      { n: "Vermelhão", p: 75.00 },
      { n: "Vinho Mioranza", p: 20.00 },
      { n: "Vinho Canção", p: 20.00 },
      { n: "Vinho Campo", p: 18.00 }
    ]}
  ];

  var brl = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var lista = document.getElementById("lista");
  var chips = document.getElementById("chips");
  var busca = document.getElementById("busca");
  var vazio = document.getElementById("vazio");
  var ativa = MENU[0].id;
  var io = ("IntersectionObserver" in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); }
    });
  }, { threshold: 0.08 }) : null;

  function norm(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function wa(texto) { return "https://wa.me/" + FONE + "?text=" + encodeURIComponent(texto); }

  function priceEl(it) {
    if (it.p2) {
      var box = el("span", "item-right");
      it.p2.forEach(function (v, i) {
        var s = el("span", "price two");
        s.appendChild(el("small", null, i === 0 ? "Garrafa" : "Combo"));
        s.appendChild(document.createTextNode(brl.format(v)));
        box.appendChild(s);
      });
      return box;
    }
    return el("span", "price", brl.format(it.p));
  }

  function itemEl(it, cat, extra) {
    var li = el("li", "item" + (it.falta ? " out" : ""));
    var name = el("span", "item-name", it.n);
    if (it.d) name.appendChild(el("small", null, it.d));
    li.appendChild(name);
    var right = el("span", "item-right");
    if (it.falta) {
      right.appendChild(el("span", "badge-out", "Em falta"));
    } else {
      right.appendChild(priceEl(it));
      if (!extra) {
        var a = el("a", "order", "+");
        a.href = wa("Olá! Quero pedir: " + it.n + " (" + cat + ")");
        a.target = "_blank"; a.rel = "noopener";
        a.setAttribute("aria-label", "Pedir " + it.n + " pelo WhatsApp");
        right.appendChild(a);
      }
    }
    li.appendChild(right);
    return li;
  }

  function render() {
    var q = norm(busca.value.trim());
    lista.textContent = "";
    var count = 0, idx = 0;
    MENU.forEach(function (c) {
      if (!q && ativa !== c.id) return;
      var itens = c.itens.filter(function (it) {
        return !q || norm(it.n + " " + (it.d || "") + " " + c.titulo).indexOf(q) !== -1;
      });
      if (!itens.length) return;
      count += itens.length;
      var card = el("article", "card");
      card.appendChild(el("h3", null, c.titulo));
      var ul = el("ul", "items");
      itens.forEach(function (it) { ul.appendChild(itemEl(it, c.titulo, false)); });
      card.appendChild(ul);
      if (c.extras && !q) {
        var ex = el("div", "extras");
        ex.appendChild(el("h4", null, c.extras.t));
        var ul2 = el("ul", "items");
        c.extras.i.forEach(function (it) { ul2.appendChild(itemEl(it, c.titulo, true)); });
        ex.appendChild(ul2);
        card.appendChild(ex);
      }
      if (c.obs) card.appendChild(el("p", "obs", "Obs: " + c.obs));
      card.style.setProperty("--i", String(Math.min(idx, 8)));
      idx++;
      lista.appendChild(card);
      if (io && card.getBoundingClientRect().top > window.innerHeight) {
        card.classList.add("espera");
        io.observe(card);
      }
    });
    lista.classList.toggle("solo", lista.children.length === 1);
    vazio.hidden = count > 0;
  }

  function buildChips() {
    MENU.forEach(function (c) {
      var b = el("button", "chip", c.titulo);
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", c.id === ativa ? "true" : "false");
      b.addEventListener("click", function () {
        ativa = c.id;
        busca.value = "";
        Array.prototype.forEach.call(chips.children, function (x) { x.setAttribute("aria-selected", "false"); });
        b.setAttribute("aria-selected", "true");
        render();
        var topo = document.querySelector(".menu-head");
        if (topo) window.scrollTo({ top: topo.getBoundingClientRect().top + window.scrollY - 70, behavior: "smooth" });
      });
      chips.appendChild(b);
    });
  }

  busca.addEventListener("input", function () {
    chips.classList.toggle("off", busca.value.trim() !== "");
    render();
  });
  buildChips();
  render();

  // abas: início, cardápio e contato (uma página por vez)
  var views = document.querySelectorAll(".view");
  var tabs = document.querySelectorAll("#abas a");
  var nomes = ["inicio", "cardapio", "contato"];
  function mostrar() {
    var nome = location.hash.replace("#", "");
    if (nomes.indexOf(nome) === -1) nome = "inicio";
    Array.prototype.forEach.call(views, function (v) { v.hidden = v.getAttribute("data-view") !== nome; });
    Array.prototype.forEach.call(tabs, function (t) {
      var on = t.getAttribute("data-tab") === nome;
      if (on) t.setAttribute("aria-current", "page"); else t.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
    if (nome === "cardapio") render();
  }
  window.addEventListener("hashchange", mostrar);
  mostrar();
})();
