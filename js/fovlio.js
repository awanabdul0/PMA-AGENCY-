// Qui raccolgo i prodotti, i prezzi, i colori e le foto che mostro nel sito.
const prodotti = [
  {
    id: "felpa-zip",
    nome: "Felpa con Cappuccio e Zip",
    prezzo: 58,
    descrizione: "Felpa con zip frontale, disponibile nei colori borgogna e rosso.",
    categoria: "Felpe",
    disponibile: true,
    quantita: 10,
    varianti: [
      { colore: "Borgogna", immagini: ["felpa con capuccio borgogna avanti.webp", "felpa con capuccio borgogna.webp"] },
      { colore: "Rossa", immagini: ["felpa con capuccio rossa avanti.webp", "felpa con capuccio rossa dietro.webp"] }
    ]
  },
  {
    id: "felpa-desert",
    nome: "Felpa con Cappuccio Desert Dust",
    prezzo: 54,
    descrizione: "Felpa con cappuccio color Desert Dust.",
    categoria: "Felpe",
    disponibile: true,
    quantita: 15,
    varianti: [{ colore: "Desert Dust", immagini: ["felpa con capuccio desert dust front.webp", "felpa con capuccio desert dust back.webp", "felpa con capuccio desert dust.webp"] }]
  },
  {
    id: "felpa-rosa",
    nome: "Felpa con Cappuccio Rosa",
    prezzo: 52,
    descrizione: "Felpa con cappuccio color rosa.",
    categoria: "Felpe",
    disponibile: true,
    quantita: 2,
    varianti: [{ colore: "Rosa", immagini: ["felpa con capuccio rosa avanti.webp", "felpa con capuccio  rosa dietro.webp"] }]
  },
  {
    id: "felpa-bianca-oversize",
    nome: "Felpa Oversize Bianca",
    prezzo: 55,
    descrizione: "Felpa oversize con cappuccio color bianco.",
    categoria: "Felpe",
    disponibile: true,
    quantita: 5,
    varianti: [{ colore: "Bianca", immagini: ["felpa con capuccio bianca oversize.webp"] }]
  },
  {
    id: "felpa-bianca-zip",
    nome: "Felpa Bianca con Zip",
    prezzo: 58,
    descrizione: "Felpa bianca con cappuccio e zip frontale.",
    categoria: "Felpe",
    disponibile: true,
    quantita: 8,
    varianti: [{ colore: "Bianca", immagini: ["felpa con capuccio bianco con zip 1.webp", "felpa con capuccio back bianco.webp"] }]
  },
  {
    id: "felpa-nera-oversize",
    nome: "Felpa Oversize Nera",
    prezzo: 59,
    descrizione: "Felpa oversize nera con cappuccio.",
    categoria: "Felpe",
    disponibile: true,
    quantita: 12,
    varianti: [{ colore: "Nera", immagini: ["felpa uomo oversize nera.webp"] }]
  },
  {
    id: "felpa-rossa-oversize",
    nome: "Felpa Oversize Rossa",
    prezzo: 59,
    descrizione: "Felpa oversize rossa con cappuccio.",
    categoria: "Felpe",
    disponibile: true,
    quantita: 3,
    varianti: [{ colore: "Rossa", immagini: ["felpa con capuccio rossa oversize.webp"] }]
  },
  {
    id: "maglietta-nera",
    nome: "T-shirt Nera Essential",
    prezzo: 25,
    descrizione: "T-shirt nera essenziale con un piccolo logo sul petto.",
    categoria: "T-shirt",
    disponibile: true,
    quantita: 7,
    varianti: [{ colore: "Nera", immagini: ["tshirt nera front.webp"] }]
  },
  {
    id: "maglietta-kakapo",
    nome: "T-shirt Kakapo Stone",
    prezzo: 29,
    descrizione: "T-shirt color pietra con grafica Kakapo.",
    categoria: "T-shirt",
    disponibile: true,
    quantita: 20,
    varianti: [{ colore: "Stone", immagini: ["tshirt kakapo stone fronte.avif", "tshirt kakapo stone retro.avif", "tshirt kakapo stone dettaglio.avif"] }]
  },
  {
    id: "maglietta-prugna",
    nome: "T-shirt Prugna",
    prezzo: 25,
    descrizione: "T-shirt a manica corta color prugna.",
    categoria: "T-shirt",
    disponibile: true,
    quantita: 4,
    varianti: [{ colore: "Prugna", immagini: ["tshirt prugna fornt.webp", "tshirt prugna.webp"] }]
  },
  {
    id: "maglietta-popart",
    nome: "T-shirt Popart Off-White",
    prezzo: 29,
    descrizione: "T-shirt off-white con grafica Popart.",
    categoria: "T-shirt",
    disponibile: true,
    quantita: 6,
    varianti: [{ colore: "Off-white", immagini: ["Defeua-COLOURS-tshirt-popart-front-offwhite_ec187d2d-f477-4800-a963-5d23da017c19.webp", "Defeua-COLOURS-tshirt-popart-front-back_e0660877-f88b-45ae-8806-83d08817e2a1.webp"] }]
  },
  {
    id: "top-nero",
    nome: "Top Corto Nero",
    prezzo: 22,
    descrizione: "Top corto nero con viste fronte, retro e dettaglio.",
    categoria: "Top",
    disponibile: true,
    quantita: 9,
    varianti: [{ colore: "Nera", immagini: ["top corto nera.webp", "top corto nera back.webp", "top corto nera d.webp"] }]
  }
];

// Qui preparo i valori e i piccoli strumenti che uso nel resto del sito.
const chiaveCarrello = "radice_cart_v1";
const chiaveInventario = "radice_inventory_v1";
const elemento = (id) => document.getElementById(id);
const ordinaPrezzo = elemento("ordina-prezzo");
const griglia = elemento("griglia-prodotti");
const filtroCategoria = elemento("filtro-categoria");
const ricercaProdotto = elemento("ricerca-prodotto");
const finestraProdotto = elemento("prodotto");
const euro = (importo) => importo.toLocaleString("it-IT", { style: "currency", currency: "EUR" });
const trovaProdotto = (id) => prodotti.find((prodotto) => prodotto.id === id);
const urlImmagine = (nome) => `immagini per progetto gpoi/${encodeURIComponent(nome)}`;
const normalizza = (testo) => testo.toLowerCase().trim();
let prodottoSelezionato;
let varianteSelezionata = 0;
let carrello = [];
let timerNotifica;

// Qui applico lo stock aggiornato dopo la conferma degli ordini.
function applicaInventarioSalvato() {
  try {
    const salvato = JSON.parse(localStorage.getItem(chiaveInventario) || "{}");
    if (!salvato || typeof salvato !== "object" || Array.isArray(salvato)) return;

    prodotti.forEach((prodotto) => {
      const quantita = salvato[prodotto.id];
      if (!Number.isInteger(quantita) || quantita < 0) return;
      prodotto.quantita = quantita;
      prodotto.disponibile = quantita > 0;
    });
  } catch (errore) {
    console.error("Impossibile leggere lo stock salvato.", errore);
  }
}

applicaInventarioSalvato();

// Qui riprendo il carrello salvato e tengo solo gli articoli con dati validi.
try {
  const salvato = JSON.parse(localStorage.getItem(chiaveCarrello) || "[]");
  if (Array.isArray(salvato)) {
    carrello = salvato.reduce((articoli, articolo) => {
      const prodotto = articolo && trovaProdotto(articolo.prodotto || articolo.productId);
      const colore = articolo.colore || articolo.color;
      const taglia = articolo.taglia || articolo.size;
      const quantita = articolo.quantita || articolo.qty;
      const coloreValido = prodotto && prodotto.varianti.some((variante) => variante.colore === colore);

      if (coloreValido && ["S", "M", "L", "XL"].includes(taglia) && Number.isInteger(quantita) && quantita > 0) {
        articoli.push({
          prodotto: prodotto.id,
          colore,
          taglia,
          quantita: Math.min(quantita, prodotto.quantita)
        });
      }
      return articoli;
    }, []);
  }
} catch {
  carrello = [];
}

// Qui salvo il carrello nel browser e dico se il salvataggio è riuscito.
function salvaCarrello() {
  try {
    localStorage.setItem(chiaveCarrello, JSON.stringify(carrello));
    return true;
  } catch {
    return false;
  }
}

// Qui mostro un messaggio per pochi secondi e poi lo nascondo.
function mostraNotifica(testo) {
  const notifica = elemento("notifica");
  if (!notifica) return;
  notifica.textContent = testo;
  notifica.classList.add("visibile");
  window.clearTimeout(timerNotifica);
  timerNotifica = window.setTimeout(() => notifica.classList.remove("visibile"), 2600);
}

// Qui aggiorno il numerino sull'icona del carrello.
function aggiornaConteggioCarrello() {
  const conteggioCarrello = elemento("conteggio-carrello");
  const quantitaTotale = carrello.reduce((somma, articolo) => somma + articolo.quantita, 0);
  if (conteggioCarrello) conteggioCarrello.textContent = String(quantitaTotale);
}

// Qui preparo le categorie disponibili nel filtro.
function preparaFiltroCategorie() {
  const categorie = [...new Set(prodotti.map((prodotto) => prodotto.categoria))];
  filtroCategoria.innerHTML = [
    '<option value="Tutti">Tutte</option>',
    ...categorie.map((categoria) => `<option value="${categoria}">${categoria}</option>`)
  ].join("");
}

// Qui mostro i prodotti che corrispondono alla categoria e alla ricerca.
function mostraProdotti() {
  const categoria = filtroCategoria.value;
  const ricerca = normalizza(ricercaProdotto.value.trim());
  const prodottiVisibili = prodotti.filter((prodotto) => {


    const testo = normalizza([
      prodotto.nome,
      prodotto.categoria,
      prodotto.descrizione,
      ...prodotto.varianti.map((variante) => variante.colore)
    ].join(" "));

    return (!categoria || categoria === "Tutti" || prodotto.categoria === categoria)
      && (!ricerca || testo.includes(ricerca));
  });
  const ordinamento = ordinaPrezzo.value;
  if (ordinamento === "crescente") {
    prodottiVisibili.sort((a, b) => a.prezzo - b.prezzo);
  } else if (ordinamento === "decrescente") {
    prodottiVisibili.sort((a, b) => b.prezzo - a.prezzo);
  }

  griglia.innerHTML = prodottiVisibili.map((prodotto, indice) => {
    const variante = prodotto.varianti[0];
    const secondaImmagine = variante.immagini[1];
    const prioritaCaricamento = indice < 6 ? "eager" : "lazy";
    return `
      <article class="scheda-prodotto" data-prodotto="${prodotto.id}">
        <button class="apri-prodotto${secondaImmagine ? " ha-foto-alternativa" : ""}" type="button" data-apri-prodotto="${prodotto.id}">
          <span class="contenitore-immagine">
            <img class="immagine-prodotto" src="${urlImmagine(variante.immagini[0])}" alt="${prodotto.nome} - ${variante.colore}" loading="${prioritaCaricamento}" decoding="async">
            ${secondaImmagine ? `<img class="immagine-prodotto immagine-alternativa" src="${urlImmagine(secondaImmagine)}" alt="" aria-hidden="true" loading="${prioritaCaricamento}" decoding="async">` : ""}
            <span class="categoria-prodotto">${prodotto.categoria}</span>
          </span>
          <span class="testo-prodotto">
            <span class="nome-prodotto">${prodotto.nome}</span>
            <span class="etichetta-variante">Colore: ${prodotto.varianti.map((voce) => voce.colore).join(", ")}</span>
            <span class="prezzo-prodotto">${euro(prodotto.prezzo)}</span>
            <span class="etichetta-variante">${prodotto.disponibile && prodotto.quantita > 0 ? `${prodotto.quantita} disponibili` : "Esaurito"}</span>
            <span class="dettagli-prodotto">Dettagli</span>
          </span>
        </button>
      </article>`;
  }).join("");

  const totale = prodottiVisibili.length;
  elemento("numero-risultati").textContent = `${totale} ${totale === 1 ? "prodotto" : "prodotti"}`;
  elemento("nessun-risultato").hidden = totale > 0;
}

// Qui preparo la foto grande e le miniature del prodotto scelto.
function mostraGalleria(prodotto, variante) {
  const immagine = elemento("immagine-prodotto");
  immagine.alt = `${prodotto.nome} - ${variante.colore}`;
  elemento("miniature-prodotto").innerHTML = variante.immagini.map((nome, indice) => `
    <button class="miniatura${indice === 0 ? " attiva" : ""}" type="button" data-immagine="${indice}" aria-label="Visualizza foto ${indice + 1}">
      <img src="${urlImmagine(nome)}" alt="" loading="lazy">
    </button>`).join("");
  elemento("foto-prodotto-successiva").disabled = variante.immagini.length < 2;
  selezionaImmagineGalleria(0);
}

// Qui faccio entrare la nuova foto con un piccolo movimento.
function animaCambioImmagine(immagine) {
  immagine.classList.remove("immagine-in-entrata");
  void immagine.offsetWidth;
  immagine.classList.add("immagine-in-entrata");
}

// Qui cambio la foto grande e segno la miniatura che ho scelto.
function selezionaImmagineGalleria(indice) {
  const variante = prodottoSelezionato.varianti[varianteSelezionata];
  const immagine = elemento("immagine-prodotto");
  const url = urlImmagine(variante.immagini[indice]);

  if (immagine.getAttribute("src") !== url) {
    immagine.src = url;
    animaCambioImmagine(immagine);
  }

  elemento("miniature-prodotto").querySelectorAll(".miniatura").forEach((miniatura) => {
    miniatura.classList.toggle("attiva", Number(miniatura.dataset.immagine) === indice);
  });
  const prossima = (indice + 1) % variante.immagini.length;
  elemento("foto-prodotto-successiva").setAttribute(
    "aria-label",
    `Mostra la foto successiva (${prossima + 1} di ${variante.immagini.length})`
  );
}

// Qui apro i dettagli del prodotto e preparo foto, taglie e colori.
function apriProdotto(id) {
  prodottoSelezionato = trovaProdotto(id);
  if (!prodottoSelezionato) return;

  varianteSelezionata = 0;
  elemento("titolo-prodotto").textContent = prodottoSelezionato.nome;
  elemento("descrizione-prodotto").textContent = prodottoSelezionato.descrizione;
  elemento("prezzo-modale").textContent = euro(prodottoSelezionato.prezzo);
  elemento("categoria-prodotto").textContent = prodottoSelezionato.categoria;
  elemento("contenitore-colore").hidden = prodottoSelezionato.varianti.length === 1;
  elemento("colore-prodotto").innerHTML = prodottoSelezionato.varianti
    .map((variante, indice) => `<option value="${indice}">${variante.colore}</option>`).join("");
  mostraGalleria(prodottoSelezionato, prodottoSelezionato.varianti[0]);
  const pulsante = elemento("aggiungi-carrello");
  const disponibile = prodottoSelezionato.disponibile && prodottoSelezionato.quantita > 0;
  pulsante.disabled = !disponibile;
  pulsante.textContent = disponibile ? "Aggiungi al carrello" : "Esaurito";
  elemento("taglia-prodotto").innerHTML = ["S", "M", "L", "XL"]
    .map((taglia) => `<option value="${taglia}">${taglia}</option>`).join("");
  finestraProdotto.showModal();
  document.body.classList.add("finestra-aperta");
}

// Qui aggiorno la lista quando scelgo una categoria o cerco un prodotto.
filtroCategoria?.addEventListener("change", mostraProdotti);
ordinaPrezzo?.addEventListener("change", mostraProdotti);
ricercaProdotto?.addEventListener("input", mostraProdotti);

// Qui apro i dettagli quando scelgo una scheda del catalogo.
griglia?.addEventListener("click", (evento) => {
  const pulsante = evento.target.closest("[data-apri-prodotto]");
  if (pulsante) apriProdotto(pulsante.dataset.apriProdotto);
});

// Qui mostro le foto del colore che ho scelto.
elemento("colore-prodotto")?.addEventListener("change", (evento) => {
  varianteSelezionata = Number(evento.target.value);
  mostraGalleria(prodottoSelezionato, prodottoSelezionato.varianti[varianteSelezionata]);
});

// Qui cambio la foto grande quando scelgo una miniatura.
elemento("miniature-prodotto")?.addEventListener("click", (evento) => {
  const pulsante = evento.target.closest("[data-immagine]");
  if (!pulsante) return;

  selezionaImmagineGalleria(Number(pulsante.dataset.immagine));
});

// Qui passo alla foto successiva del prodotto.
elemento("foto-prodotto-successiva")?.addEventListener("click", () => {
  const variante = prodottoSelezionato.varianti[varianteSelezionata];
  const immagine = elemento("immagine-prodotto");
  const corrente = variante.immagini.findIndex((nome) => urlImmagine(nome) === immagine.getAttribute("src"));
  selezionaImmagineGalleria((corrente + 1) % variante.immagini.length);
});

// Qui aggiungo al carrello il prodotto con il colore e la taglia scelti.
elemento("aggiungi-carrello")?.addEventListener("click", () => {
  const quantitaNelCarrello = carrello
    .filter((voce) => voce.prodotto === prodottoSelezionato.id)
    .reduce((somma, voce) => somma + voce.quantita, 0);
  if (quantitaNelCarrello >= prodottoSelezionato.quantita) {
    mostraNotifica("Quantità disponibile raggiunta.");
    return;
  }

  const variante = prodottoSelezionato.varianti[varianteSelezionata];
  const taglia = elemento("taglia-prodotto").value;
  const articolo = carrello.find((voce) =>
    voce.prodotto === prodottoSelezionato.id && voce.colore === variante.colore && voce.taglia === taglia
  );

  if (articolo) articolo.quantita += 1;
  else carrello.push({ prodotto: prodottoSelezionato.id, colore: variante.colore, taglia, quantita: 1 });

  const salvato = salvaCarrello();
  aggiornaConteggioCarrello();
  mostraNotifica(salvato ? "Articolo aggiunto al carrello." : "Impossibile salvare il carrello in questo browser.");
  finestraProdotto.close();
});

// Qui apro la pagina del carrello quando clicco l'icona.
elemento("carrello")?.addEventListener("click", () => {
  window.location.href = "fcarello.html#finestra-carrello";
});

// Qui chiudo i dettagli se clicco fuori dalla finestra o sul pulsante di chiusura.
finestraProdotto?.addEventListener("click", (evento) => {
  if (evento.target === finestraProdotto || evento.target.closest("[data-chiudi-prodotto]")) {
    finestraProdotto.close();
  }
});

// Qui tolgo il blocco dello scorrimento quando chiudo i dettagli.
finestraProdotto?.addEventListener("close", () => {
  document.body.classList.remove("finestra-aperta");
});

// Aggiorno sempre il numerino sull'icona del carrello in alto.
aggiornaConteggioCarrello();

// Avvio il catalogo solo se sono in fovlio.html
if (griglia) {
  preparaFiltroCategorie();
  mostraProdotti();
  if (new URLSearchParams(window.location.search).get("ordine") === "confermato") {
    mostraNotifica("Ordine confermato.");
    window.history.replaceState({}, "", "fovlio.html");
  }
}
