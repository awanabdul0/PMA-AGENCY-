// Qui raccolgo i prodotti, i prezzi, i colori e le foto che mostro nel sito.
const prodotti = [
  {
    id: "felpa-zip",
    nome: "Felpa con Cappuccio e Zip",
    prezzo: 58,
    descrizione: "Felpa con zip frontale, disponibile nei colori borgogna e rosso.",
    categoria: "Felpe",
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
    varianti: [{ colore: "Desert Dust", immagini: ["felpa con capuccio desert dust front.webp", "felpa con capuccio desert dust back.webp", "felpa con capuccio desert dust.webp"] }]
  },
  {
    id: "felpa-rosa",
    nome: "Felpa con Cappuccio Rosa",
    prezzo: 52,
    descrizione: "Felpa con cappuccio color rosa.",
    categoria: "Felpe",
    varianti: [{ colore: "Rosa", immagini: ["felpa con capuccio rosa avanti.webp", "felpa con capuccio  rosa dietro.webp"] }]
  },
  {
    id: "felpa-bianca-oversize",
    nome: "Felpa Oversize Bianca",
    prezzo: 55,
    descrizione: "Felpa oversize con cappuccio color bianco.",
    categoria: "Felpe",
    varianti: [{ colore: "Bianca", immagini: ["felpa con capuccio bianca oversize.webp"] }]
  },
  {
    id: "felpa-bianca-zip",
    nome: "Felpa Bianca con Zip",
    prezzo: 58,
    descrizione: "Felpa bianca con cappuccio e zip frontale.",
    categoria: "Felpe",
    varianti: [{ colore: "Bianca", immagini: ["felpa con capuccio bianco con zip 1.webp", "felpa con capuccio back bianco.webp"] }]
  },
  {
    id: "felpa-nera-oversize",
    nome: "Felpa Oversize Nera",
    prezzo: 59,
    descrizione: "Felpa oversize nera con cappuccio.",
    categoria: "Felpe",
    varianti: [{ colore: "Nera", immagini: ["felpa uomo oversize nera.webp"] }]
  },
  {
    id: "felpa-rossa-oversize",
    nome: "Felpa Oversize Rossa",
    prezzo: 59,
    descrizione: "Felpa oversize rossa con cappuccio.",
    categoria: "Felpe",
    varianti: [{ colore: "Rossa", immagini: ["felpa con capuccio rossa oversize.webp"] }]
  },
  {
    id: "maglietta-nera",
    nome: "T-shirt Nera Essential",
    prezzo: 25,
    descrizione: "T-shirt nera essenziale con un piccolo logo sul petto.",
    categoria: "T-shirt",
    varianti: [{ colore: "Nera", immagini: ["tshirt nera front.webp"] }]
  },
  {
    id: "maglietta-kakapo",
    nome: "T-shirt Kakapo Stone",
    prezzo: 29,
    descrizione: "T-shirt color pietra con grafica Kakapo.",
    categoria: "T-shirt",
    varianti: [{ colore: "Stone", immagini: ["tshirt kakapo stone fronte.avif", "tshirt kakapo stone retro.avif", "tshirt kakapo stone dettaglio.avif"] }]
  },
  {
    id: "maglietta-prugna",
    nome: "T-shirt Prugna",
    prezzo: 25,
    descrizione: "T-shirt a manica corta color prugna.",
    categoria: "T-shirt",
    varianti: [{ colore: "Prugna", immagini: ["tshirt prugna fornt.webp", "tshirt prugna.webp"] }]
  },
  {
    id: "maglietta-popart",
    nome: "T-shirt Popart Off-White",
    prezzo: 29,
    descrizione: "T-shirt off-white con grafica Popart.",
    categoria: "T-shirt",
    varianti: [{ colore: "Off-white", immagini: ["Defeua-COLOURS-tshirt-popart-front-offwhite_ec187d2d-f477-4800-a963-5d23da017c19.webp", "Defeua-COLOURS-tshirt-popart-front-back_e0660877-f88b-45ae-8806-83d08817e2a1.webp"] }]
  },
  {
    id: "top-nero",
    nome: "Top Corto Nero",
    prezzo: 22,
    descrizione: "Top corto nero con viste fronte, retro e dettaglio.",
    categoria: "Top",
    varianti: [{ colore: "Nera", immagini: ["top corto nera.webp", "top corto nera back.webp", "top corto nera d.webp"] }]
  }
];

// Qui preparo i valori e i piccoli strumenti che uso nel resto del sito.
const chiaveCarrello = "radice_cart_v1";
const spedizioneGratuitaDa = 50;
const costoSpedizione = 4.9;
const elemento = (id) => document.getElementById(id);
const griglia = elemento("griglia-prodotti");
const filtroCategoria = elemento("filtro-categoria");
const ricercaProdotto = elemento("ricerca-prodotto");
const finestraProdotto = elemento("prodotto");
const finestraCarrello = elemento("finestra-carrello");
const euro = (importo) => importo.toLocaleString("it-IT", { style: "currency", currency: "EUR" });
const trovaProdotto = (id) => prodotti.find((prodotto) => prodotto.id === id);
const urlImmagine = (nome) => `immagini per progetto gpoi/${encodeURIComponent(nome)}`;
const normalizza = (testo) => testo.toLocaleLowerCase("it-IT").normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
let prodottoSelezionato;
let varianteSelezionata = 0;
let carrello = [];
let timerNotifica;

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
        articoli.push({ prodotto: prodotto.id, colore, taglia, quantita });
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
