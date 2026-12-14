// Qui raccolgo i dati dei prodotti necessari per mostrare e aggiornare il carrello.
const prodotti = [
  { id: "felpa-zip", nome: "Felpa con Cappuccio e Zip", prezzo: 58, quantita: 10, varianti: [{ colore: "Borgogna" }, { colore: "Rossa" }] },
  { id: "felpa-desert", nome: "Felpa con Cappuccio Desert Dust", prezzo: 54, quantita: 15, varianti: [{ colore: "Desert Dust" }] },
  { id: "felpa-rosa", nome: "Felpa con Cappuccio Rosa", prezzo: 52, quantita: 2, varianti: [{ colore: "Rosa" }] },
  { id: "felpa-bianca-oversize", nome: "Felpa Oversize Bianca", prezzo: 55, quantita: 5, varianti: [{ colore: "Bianca" }] },
  { id: "felpa-bianca-zip", nome: "Felpa Bianca con Zip", prezzo: 58, quantita: 8, varianti: [{ colore: "Bianca" }] },
  { id: "felpa-nera-oversize", nome: "Felpa Oversize Nera", prezzo: 59, quantita: 12, varianti: [{ colore: "Nera" }] },
  { id: "felpa-rossa-oversize", nome: "Felpa Oversize Rossa", prezzo: 59, quantita: 3, varianti: [{ colore: "Rossa" }] },
  { id: "maglietta-nera", nome: "T-shirt Nera Essential", prezzo: 25, quantita: 7, varianti: [{ colore: "Nera" }] },
  { id: "maglietta-kakapo", nome: "T-shirt Kakapo Stone", prezzo: 29, quantita: 20, varianti: [{ colore: "Stone" }] },
  { id: "maglietta-prugna", nome: "T-shirt Prugna", prezzo: 25, quantita: 4, varianti: [{ colore: "Prugna" }] },
  { id: "maglietta-popart", nome: "T-shirt Popart Off-White", prezzo: 29, quantita: 6, varianti: [{ colore: "Off-white" }] },
  { id: "top-nero", nome: "Top Corto Nero", prezzo: 22, quantita: 9, varianti: [{ colore: "Nera" }] }
];

const chiaveCarrello = "radice_cart_v1";
const chiaveInventario = "radice_inventory_v1";
const spedizioneGratuitaDa = 50;
const costoSpedizione = 4.9;
const elemento = (id) => document.getElementById(id);
const euro = (importo) => importo.toLocaleString("it-IT", { style: "currency", currency: "EUR" });
const trovaProdotto = (id) => prodotti.find((prodotto) => prodotto.id === id);
const finestraCarrello = elemento("finestra-carrello");
let carrello = [];
let timerNotifica;

// Qui recupero lo stock aggiornato dal catalogo.
function leggiInventario() {
  const inventario = Object.fromEntries(prodotti.map((prodotto) => [prodotto.id, prodotto.quantita]));
  try {
    const salvato = JSON.parse(localStorage.getItem(chiaveInventario) || "{}");
    if (!salvato || typeof salvato !== "object" || Array.isArray(salvato)) return inventario;

    prodotti.forEach((prodotto) => {
      const quantita = salvato[prodotto.id];
      if (Number.isInteger(quantita) && quantita >= 0) {
        inventario[prodotto.id] = quantita;
        prodotto.quantita = quantita;
      }
    });
  } catch (errore) {
    console.error("Impossibile leggere lo stock salvato.", errore);
  }
  return inventario;
}

function salvaInventario(inventario) {
  try {
    localStorage.setItem(chiaveInventario, JSON.stringify(inventario));
    return true;
  } catch (errore) {
    console.error("Impossibile salvare lo stock aggiornato.", errore);
    return false;
  }
}

const inventarioIniziale = leggiInventario();

// Qui riprendo il carrello salvato e tengo solo gli articoli validi.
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

// Qui aggiorno gli articoli, i prezzi e le spese che vedo nel carrello.
function aggiornaCarrello() {
  const articoli = elemento("articoli-carrello");
  const subtotale = carrello.reduce((somma, articolo) => {
    const prodotto = trovaProdotto(articolo.prodotto);
    return somma + prodotto.prezzo * articolo.quantita;
  }, 0);
  const spedizione = subtotale === 0 || subtotale >= spedizioneGratuitaDa ? 0 : costoSpedizione;

  elemento("carrello-vuoto").hidden = carrello.length > 0;
  articoli.innerHTML = carrello.map((articolo, indice) => {
    const prodotto = trovaProdotto(articolo.prodotto);
    return `
      <article class="articolo-carrello">
        <div class="info-articolo">
          <h3>${prodotto.nome}</h3>
          <p>${articolo.colore} · Taglia ${articolo.taglia}</p>
          <p class="prezzo-articolo">${euro(prodotto.prezzo)} cad.</p>
        </div>
        <div class="comandi-quantita" aria-label="Quantità">
          <button type="button" data-azione="diminuisci" data-indice="${indice}" aria-label="Riduci quantità">−</button>
          <span>${articolo.quantita}</span>
          <button type="button" data-azione="aumenta" data-indice="${indice}" aria-label="Aumenta quantità">+</button>
        </div>
        <strong class="totale-articolo">${euro(prodotto.prezzo * articolo.quantita)}</strong>
        <button type="button" class="rimuovi-articolo" data-azione="rimuovi" data-indice="${indice}">Rimuovi</button>
      </article>`;
  }).join("");

  elemento("subtotale-carrello").textContent = euro(subtotale);
  elemento("spedizione-carrello").textContent = spedizione ? euro(spedizione) : (subtotale ? "Gratuita" : euro(0));
  elemento("totale-carrello").textContent = euro(subtotale + spedizione);
  elemento("conferma-ordine").disabled = carrello.length === 0;
  elemento("nota-spedizione").textContent = subtotale >= spedizioneGratuitaDa
    ? "Hai diritto alla spedizione gratuita."
    : subtotale
      ? `Aggiungi ${euro(spedizioneGratuitaDa - subtotale)} per la spedizione gratuita.`
      : `Spedizione gratuita per ordini da ${euro(spedizioneGratuitaDa)}.`;
}

// Qui confermo l'ordine e svuoto il carrello solo se riesco a salvarlo.
elemento("form-checkout")?.addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!carrello.length) return;

  const inventarioAggiornato = { ...inventarioIniziale };
  carrello.forEach((articolo) => {
    const quantitaDisponibile = inventarioAggiornato[articolo.prodotto] ?? 0;
    inventarioAggiornato[articolo.prodotto] = Math.max(0, quantitaDisponibile - articolo.quantita);
  });

  if (!salvaInventario(inventarioAggiornato)) {
    mostraNotifica("Ordine non confermato: impossibile aggiornare lo stock.");
    return;
  }

  const articoliOrdine = carrello;
  carrello = [];
  if (!salvaCarrello()) {
    carrello = articoliOrdine;
    salvaInventario(inventarioIniziale);
    aggiornaCarrello();
    mostraNotifica("Ordine non confermato: impossibile salvare il carrello in questo browser.");
    return;
  }

  aggiornaCarrello();
  window.location.href = "fovlio.html?ordine=confermato";
});

// Qui aumento o diminuisco le quantità, oppure tolgo un articolo dal carrello.
elemento("articoli-carrello")?.addEventListener("click", (evento) => {
  const pulsante = evento.target.closest("[data-azione]");
  if (!pulsante) return;

  const indice = Number(pulsante.dataset.indice);
  const articolo = carrello[indice];
  if (!articolo) return;

  if (pulsante.dataset.azione === "aumenta") {
    const prodotto = trovaProdotto(articolo.prodotto);
    const quantitaNelCarrello = carrello
      .filter((voce) => voce.prodotto === articolo.prodotto)
      .reduce((somma, voce) => somma + voce.quantita, 0);
    if (quantitaNelCarrello < prodotto.quantita) articolo.quantita += 1;
  }
  if (pulsante.dataset.azione === "diminuisci") articolo.quantita -= 1;
  if (pulsante.dataset.azione === "rimuovi" || articolo.quantita === 0) carrello.splice(indice, 1);

  if (!salvaCarrello()) mostraNotifica("Impossibile salvare le modifiche al carrello in questo browser.");
  aggiornaCarrello();
});

// Qui chiudo il carrello se clicco fuori dalla finestra o sul pulsante di chiusura.
finestraCarrello?.addEventListener("click", (evento) => {
  if (evento.target === finestraCarrello || evento.target.closest("[data-chiudi-carrello]")) {
    finestraCarrello.close();
  }
});

// Qui torno alla pagina dei prodotti quando chiudo il carrello.
finestraCarrello?.addEventListener("close", () => {
  window.location.href = "fovlio.html";
});

// Avvio la lista articoli e totali.
aggiornaCarrello();
finestraCarrello.showModal();
document.body.classList.add("finestra-aperta");
