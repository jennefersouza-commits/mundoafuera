 { id: 1, nome: "Cinque Terre", pais: "Itália", continente: "Europa", tipo: "Praia", popularidade: "Popular", descricao: "Cinco vilarejos coloridos entre montanhas e o mar da Ligúria. Um convite para caminhar, provar a culinária local e apreciar a paisagem.", imagem: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1000", melhorEpoca: "Primavera e início do outono", destaque: "Vilarejos costeiros e trilhas panorâmicas" },
  { id: 2, nome: "Bali", pais: "Indonésia", continente: "Ásia", tipo: "Natureza", popularidade: "Popular", descricao: "Uma ilha conhecida por seus templos, terraços de arroz, praias e tradições culturais. Vale explorar além das áreas mais movimentadas.", imagem: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1000", melhorEpoca: "Estação mais seca, em geral de abril a outubro", destaque: "Templos, natureza e cultura" },
  { id: 3, nome: "Santorini", pais: "Grécia", continente: "Europa", tipo: "Praia", popularidade: "Popular", descricao: "Casas brancas, cúpulas azuis e vilas sobre a caldeira vulcânica fazem desta ilha uma paisagem marcante do mar Egeu.", imagem: "https://images.unsplash.com/photo-1533105079780-92b9be077", melhorEpoca: "Primavera e início do outono", destaque: "Arquitetura e paisagens do mar Egeu" },
  { id: 4, nome: "Nova York", pais: "Estados Unidos", continente: "América", tipo: "Cidade", popularidade: "Popular", descricao: "Uma metrópole de bairros diversos, museus, parques, gastronomia e uma energia urbana muito própria.", imagem: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=1000", melhorEpoca: "Primavera e outono", destaque: "Museus, bairros e vida urbana" },
  { id: 5, nome: "Ksamil", pais: "Albânia", continente: "Europa", tipo: "Praia", popularidade: "Pouco explorado", descricao: "Uma pequena localidade da Riviera Albanesa, conhecida por suas enseadas e águas claras. A região pode ficar movimentada no verão.", imagem: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1000", melhorEpoca: "Maio, junho e setembro", destaque: "Enseadas e litoral do mar Jônico" },
  { id: 6, nome: "Ilhas Faroé", pais: "Reino da Dinamarca", continente: "Europa", tipo: "Natureza", popularidade: "Pouco explorado", descricao: "Um arquipélago do Atlântico Norte com falésias, vilarejos pequenos, trilhas e paisagens verdes dramáticas.", imagem: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=1000", melhorEpoca: "Verão, para dias mais longos", destaque: "Falésias, trilhas e vilarejos" },
  { id: 7, nome: "Chefchaouen", pais: "Marrocos", continente: "África", tipo: "Cultura", popularidade: "Pouco explorado", descricao: "Uma cidade nas montanhas do Rif, famosa por suas ruas em tons de azul, artesanato e atmosfera tranquila.", imagem: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=1000", melhorEpoca: "Primavera e outono", destaque: "Medina azul e cultura local" },
  { id: 8, nome: "São Tomé", pais: "São Tomé e Príncipe", continente: "África", tipo: "Natureza", popularidade: "Pouco explorado", descricao: "Ilha tropical com floresta, praias, comunidades acolhedoras e uma história ligada às antigas roças de cacau.", imagem: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1000", melhorEpoca: "Períodos mais secos variam ao longo do ano", destaque: "Floresta tropical e litoral" },
  { id: 9, nome: "Kotor", pais: "Montenegro", continente: "Europa", tipo: "Cultura", popularidade: "Pouco explorado", descricao: "Uma cidade histórica cercada por montanhas e pela baía de Kotor, com ruas de pedra e construções medievais.", imagem: "https://images.unsplash.com/photo-1515859005217-8a1f08870f59?w=1000", melhorEpoca: "Maio, junho e setembro", destaque: "Centro histórico e baía" },
  { id: 10, nome: "Wadi Shab", pais: "Omã", continente: "Ásia", tipo: "Aventura", popularidade: "Pouco explorado", descricao: "Um vale rochoso com trilhas e piscinas naturais de água azul-esverdeada. A visita exige atenção às condições locais e ao clima.", imagem: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1000", melhorEpoca: "Meses mais amenos", destaque: "Caminhada e piscinas naturais" },
  { id: 11, nome: "Patagônia", pais: "Chile e Argentina", continente: "América", tipo: "Aventura", popularidade: "Pouco explorado", descricao: "Uma vasta região de montanhas, geleiras, lagos e trilhas no extremo sul da América do Sul.", imagem: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000", melhorEpoca: "Primavera e verão do hemisfério sul", destaque: "Montanhas, lagos e trekking" },
  { id: 12, nome: "Ilha Sul", pais: "Nova Zelândia", continente: "Oceania", tipo: "Natureza", popularidade: "Pouco explorado", descricao: "Montanhas, fiordes, lagos e estradas cênicas compõem uma das regiões naturais mais impressionantes da Nova Zelândia.", imagem: "https://images.unsplash.com/photo-1469521669194-babe9412519a?w=1000", melhorEpoca: "De dezembro a março, em geral", destaque: "Fiordes, lagos e montanhas" }
];

const grid = document.getElementById("destinationGrid");
const searchInput = document.getElementById("searchInput");
const continentFilter = document.getElementById("continentFilter");
const typeFilter = document.getElementById("typeFilter");
const chips = document.querySelectorAll(".chip");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const modal = document.getElementById("destinationModal");
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

let popularidadeSelecionada = "todos";
let destinoAberto = null;
let favoritos = carregarFavoritos();

function carregarFavoritos() {
  try {
    return JSON.parse(localStorage.getItem("mundoAfueraFavoritos")) || [];
  } catch (erro) {
    return [];
  }
}

function salvarFavoritos() {
  localStorage.setItem("mundoAfueraFavoritos", JSON.stringify(favoritos));
}

function criarCard(destino) {
  const salvo = favoritos.includes(destino.id);
  return `
    <article class="destination-card">
      <div class="card-image-wrap">
        <img class="card-image" src="${destino.imagem}" alt="${destino.nome}, ${destino.pais}" loading="lazy">
        <span class="popularity-tag">${destino.popularidade === "Popular" ? "DESTINO CLÁSSICO" : "FORA DO ÓBVIO ✦"}</span>
        <button class="favorite-button ${salvo ? "saved" : ""}" data-favorite="${destino.id}" type="button" aria-label="${salvo ? "Remover dos" : "Adicionar aos"} favoritos">${salvo ? "♥" : "♡"}</button>
      </div>
      <div class="card-copy">
        <span class="card-location">${destino.continente.toUpperCase()} · ${destino.pais.toUpperCase()}</span>
        <h3>${destino.nome}</h3>
        <p>${destino.descricao}</p>
        <div class="card-bottom">
          <span class="card-type">${destino.tipo}</span>
          <button class="details-button" data-details="${destino.id}" type="button">Conhecer destino ↗</button>
        </div>
      </div>
    </article>`;
}

function filtrarDestinos() {
  const termo = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const continente = continentFilter.value;
  const tipo = typeFilter.value;

  const encontrados = destinos.filter(destino => {
    const texto = `${destino.nome} ${destino.pais} ${destino.continente} ${destino.tipo} ${destino.descricao}`.toLocaleLowerCase("pt-BR");
    const combinaTexto = texto.includes(termo);
    const combinaContinente = continente === "todos" || destino.continente === continente;
    const combinaTipo = tipo === "todos" || destino.tipo === tipo;
    const combinaPopularidade =
      popularidadeSelecionada === "todos" ||
      (popularidadeSelecionada === "Favoritos" ? favoritos.includes(destino.id) : destino.popularidade === popularidadeSelecionada);
    return combinaTexto && combinaContinente && combinaTipo && combinaPopularidade;
  });

  grid.innerHTML = encontrados.map(criarCard).join("");
  resultsCount.textContent = `${encontrados.length} ${encontrados.length === 1 ? "destino encontrado" : "destinos encontrados"}`;
  emptyState.hidden = encontrados.length > 0;
}

function atualizarChipAtivo(valor) {
  chips.forEach(chip => chip.classList.toggle("active", chip.dataset.popularity === valor));
}

function alternarFavorito(id) {
  if (favoritos.includes(id)) {
    favoritos = favoritos.filter(item => item !== id);
  } else {
    favoritos.push(id);
  }
  salvarFavoritos();
  filtrarDestinos();
  if (destinoAberto && destinoAberto.id === id) atualizarBotaoFavoritoModal();
}

function abrirDetalhes(id) {
  destinoAberto = destinos.find(destino => destino.id === id);
  if (!destinoAberto) return;

  document.getElementById("modalImage").src = destinoAberto.imagem;
  document.getElementById("modalImage").alt = `${destinoAberto.nome}, ${destinoAberto.pais}`;
  document.getElementById("modalLocation").textContent = `${destinoAberto.continente.toUpperCase()} · ${destinoAberto.pais.toUpperCase()}`;
  document.getElementById("modalTitle").textContent = destinoAberto.nome;
  document.getElementById("modalDescription").textContent = destinoAberto.descricao;
  document.getElementById("modalFacts").innerHTML = `
    <span><strong>Experiência:</strong> ${destinoAberto.tipo}</span>
    <span><strong>Melhor época:</strong> ${destinoAberto.melhorEpoca}</span>
    <span><strong>Em destaque:</strong> ${destinoAberto.destaque}</span>`;
  atualizarBotaoFavoritoModal();
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}

function atualizarBotaoFavoritoModal() {
  const botao = document.getElementById("modalFavorite");
  const salvo = destinoAberto && favoritos.includes(destinoAberto.id);
  botao.textContent = salvo ? "♥ Remover dos favoritos" : "♡ Salvar nos favoritos";
}

function fecharModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

searchInput.addEventListener("input", filtrarDestinos);
continentFilter.addEventListener("change", filtrarDestinos);
typeFilter.addEventListener("change", filtrarDestinos);

chips.forEach(chip => {
  chip.addEventListener("click", () => {
    popularidadeSelecionada = chip.dataset.popularity;
    atualizarChipAtivo(popularidadeSelecionada);
    filtrarDestinos();
  });
});

grid.addEventListener("click", event => {
  const favorito = event.target.closest("[data-favorite]");
  const detalhes = event.target.closest("[data-details]");
  if (favorito) alternarFavorito(Number(favorito.dataset.favorite));
  if (detalhes) abrirDetalhes(Number(detalhes.dataset.details));
});

document.getElementById("clearFilters").addEventListener("click", limparFiltros);
document.getElementById("resetEmpty").addEventListener("click", limparFiltros);
document.getElementById("clearSearch").addEventListener("click", () => {
  searchInput.value = "";
  filtrarDestinos();
  searchInput.focus();
});

function limparFiltros() {
  searchInput.value = "";
  continentFilter.value = "todos";
  typeFilter.value = "todos";
  popularidadeSelecionada = "todos";
  atualizarChipAtivo("todos");
  filtrarDestinos();
}

document.getElementById("surpriseButton").addEventListener("click", () => {
  const alternativas = destinos.filter(destino => destino.popularidade === "Pouco explorado");
  const escolhido = alternativas[Math.floor(Math.random() * alternativas.length)];
  document.getElementById("surpriseResult").textContent = `Sua próxima descoberta pode ser ${escolhido.nome}, em ${escolhido.pais}.`;
  abrirDetalhes(escolhido.id);
});

document.getElementById("modalClose").addEventListener("click", fecharModal);
modal.addEventListener("click", event => {
  if (event.target === modal) fecharModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.hidden) fecharModal();
});

document.getElementById("modalFavorite").addEventListener("click", () => {
  if (destinoAberto) alternarFavorito(destinoAberto.id);
});

document.querySelectorAll("[data-experience]").forEach(botao => {
  botao.addEventListener("click", () => {
    limparFiltros();
    typeFilter.value = botao.dataset.experience;
    filtrarDestinos();
    document.getElementById("destinos").scrollIntoView({ behavior: "smooth" });
  });
});

menuToggle.addEventListener("click", () => {
  const aberto = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(aberto));
  menuToggle.textContent = aberto ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Mostra os destinos assim que a página termina de carregar.
filtrarDestinos();
