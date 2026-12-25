export const STORAGE_KEY = "italiano-pwa-v1";
export const clean = (value) =>
  String(value).normalize("NFC").trim().replace(/\s+/g, " ");
export const normalize = (value) => clean(value).toLocaleLowerCase("cs");
export const pairKey = (c) =>
  JSON.stringify([normalize(c.it), normalize(c.cs)]);
export function uid() {
  return (
    globalThis.crypto?.randomUUID?.() ||
    `${Date.now()}-${Math.random().toString(36).slice(2)}`
  );
}
export function makeCard(it, cs, category = "") {
  return {
    id: uid(),
    it: clean(it),
    cs: clean(cs),
    category: clean(category),
    rating: "new",
    reviews: 0,
    lastReviewed: 0,
  };
}
const originalStarter = [
  ["ciao", "ahoj", "základní"],
  ["buongiorno", "dobrý den", "základní"],
  ["buonasera", "dobrý večer", "základní"],
  ["arrivederci", "na shledanou", "základní"],
  ["grazie", "děkuji", "základní"],
  ["prego", "není zač", "základní"],
  ["per favore", "prosím", "základní"],
  ["scusa", "promiň", "základní"],
  ["sì", "ano", "základní"],
  ["no", "ne", "základní"],
  ["come stai?", "jak se máš?", "seznámení"],
  ["mi chiamo…", "jmenuji se…", "seznámení"],
  ["piacere", "těší mě", "seznámení"],
  ["non capisco", "nerozumím", "základní"],
  ["puoi ripetere?", "můžeš to zopakovat?", "základní"],
  ["parlo un po’ di italiano", "mluvím trochu italsky", "seznámení"],
  ["un caffè, per favore", "jednu kávu, prosím", "kavárna"],
  ["il conto, per favore", "účet, prosím", "restaurace"],
  ["acqua naturale", "neperlivá voda", "restaurace"],
  ["sono vegetariano", "jsem vegetarián", "restaurace"],
  ["quanto costa?", "kolik to stojí?", "nakupování"],
  ["dov’è il bagno?", "kde je toaleta?", "cestování"],
  ["un biglietto", "jedna jízdenka", "cestování"],
  ["la stazione", "nádraží", "cestování"],
];
const beginnerPack = [
  ["buonanotte", "dobrou noc", "základní"],
  ["a presto", "brzy na viděnou", "základní"],
  ["a domani", "uvidíme se zítra", "základní"],
  ["a dopo", "zatím ahoj", "základní"],
  ["buona giornata", "hezký den", "základní"],
  ["buona serata", "hezký večer", "základní"],
  ["grazie mille", "moc děkuji", "základní"],
  ["mi dispiace", "je mi líto", "základní"],
  ["mi scusi", "promiňte", "základní"],
  ["va bene", "dobře", "základní"],
  ["d’accordo", "souhlasím", "základní"],
  ["non lo so", "nevím", "základní"],
  ["forse", "možná", "základní"],
  ["certo", "jistě", "základní"],
  ["anch’io", "já také", "základní"],
  ["non importa", "na tom nezáleží", "základní"],
  ["più lentamente, per favore", "pomaleji, prosím", "základní"],
  ["come si dice…?", "jak se řekne…?", "základní"],
  ["che cosa significa?", "co to znamená?", "základní"],
  ["ho capito", "rozumím", "základní"],
  ["come ti chiami?", "jak se jmenuješ?", "seznámení"],
  ["di dove sei?", "odkud jsi?", "seznámení"],
  ["sono di Praga", "jsem z Prahy", "seznámení"],
  ["dove abiti?", "kde bydlíš?", "seznámení"],
  ["abito a Brno", "bydlím v Brně", "seznámení"],
  ["quanti anni hai?", "kolik ti je let?", "seznámení"],
  ["sto bene, grazie", "mám se dobře, děkuji", "seznámení"],
  ["e tu?", "a ty?", "seznámení"],
  ["parli inglese?", "mluvíš anglicky?", "seznámení"],
  ["che lavoro fai?", "čím se živíš?", "seznámení"],
  ["chi?", "kdo?", "otázky"],
  ["che cosa?", "co?", "otázky"],
  ["dove?", "kde?", "otázky"],
  ["quando?", "kdy?", "otázky"],
  ["perché?", "proč?", "otázky"],
  ["come?", "jak?", "otázky"],
  ["quanto?", "kolik?", "otázky"],
  ["quale?", "který?", "otázky"],
  ["a che ora?", "v kolik hodin?", "otázky"],
  ["per quanto tempo?", "na jak dlouho?", "otázky"],
  ["zero", "nula", "čísla"],
  ["uno", "jedna", "čísla"],
  ["due", "dva", "čísla"],
  ["tre", "tři", "čísla"],
  ["quattro", "čtyři", "čísla"],
  ["cinque", "pět", "čísla"],
  ["sei", "šest", "čísla"],
  ["sette", "sedm", "čísla"],
  ["otto", "osm", "čísla"],
  ["nove", "devět", "čísla"],
  ["dieci", "deset", "čísla"],
  ["undici", "jedenáct", "čísla"],
  ["dodici", "dvanáct", "čísla"],
  ["tredici", "třináct", "čísla"],
  ["quattordici", "čtrnáct", "čísla"],
  ["quindici", "patnáct", "čísla"],
  ["sedici", "šestnáct", "čísla"],
  ["diciassette", "sedmnáct", "čísla"],
  ["diciotto", "osmnáct", "čísla"],
  ["diciannove", "devatenáct", "čísla"],
  ["venti", "dvacet", "čísla"],
  ["trenta", "třicet", "čísla"],
  ["quaranta", "čtyřicet", "čísla"],
  ["cinquanta", "padesát", "čísla"],
  ["sessanta", "šedesát", "čísla"],
  ["settanta", "sedmdesát", "čísla"],
  ["ottanta", "osmdesát", "čísla"],
  ["novanta", "devadesát", "čísla"],
  ["cento", "sto", "čísla"],
  ["mille", "tisíc", "čísla"],
  ["oggi", "dnes", "čas"],
  ["domani", "zítra", "čas"],
  ["ieri", "včera", "čas"],
  ["adesso", "teď", "čas"],
  ["subito", "hned", "čas"],
  ["più tardi", "později", "čas"],
  ["presto", "brzy", "čas"],
  ["tardi", "pozdě", "čas"],
  ["sempre", "vždy", "čas"],
  ["spesso", "často", "čas"],
  ["a volte", "někdy", "čas"],
  ["mai", "nikdy", "čas"],
  ["la mattina", "ráno", "čas"],
  ["il pomeriggio", "odpoledne", "čas"],
  ["la sera", "večer", "čas"],
  ["la notte", "noc", "čas"],
  ["il giorno", "den", "čas"],
  ["la settimana", "týden", "čas"],
  ["il mese", "měsíc", "čas"],
  ["l’anno", "rok", "čas"],
  ["lunedì", "pondělí", "čas"],
  ["martedì", "úterý", "čas"],
  ["mercoledì", "středa", "čas"],
  ["giovedì", "čtvrtek", "čas"],
  ["venerdì", "pátek", "čas"],
  ["sabato", "sobota", "čas"],
  ["domenica", "neděle", "čas"],
  ["che ore sono?", "kolik je hodin?", "čas"],
  ["è mezzogiorno", "je poledne", "čas"],
  ["è mezzanotte", "je půlnoc", "čas"],
  ["essere", "být", "slovesa"],
  ["avere", "mít", "slovesa"],
  ["fare", "dělat", "slovesa"],
  ["andare", "jít", "slovesa"],
  ["venire", "přijít", "slovesa"],
  ["volere", "chtít", "slovesa"],
  ["potere", "moci", "slovesa"],
  ["dovere", "muset", "slovesa"],
  ["sapere", "vědět", "slovesa"],
  ["conoscere", "znát", "slovesa"],
  ["parlare", "mluvit", "slovesa"],
  ["capire", "rozumět", "slovesa"],
  ["imparare", "učit se", "slovesa"],
  ["leggere", "číst", "slovesa"],
  ["scrivere", "psát", "slovesa"],
  ["ascoltare", "poslouchat", "slovesa"],
  ["vedere", "vidět", "slovesa"],
  ["guardare", "dívat se", "slovesa"],
  ["mangiare", "jíst", "slovesa"],
  ["bere", "pít", "slovesa"],
  ["dormire", "spát", "slovesa"],
  ["lavorare", "pracovat", "slovesa"],
  ["comprare", "koupit", "slovesa"],
  ["pagare", "platit", "slovesa"],
  ["prendere", "vzít", "slovesa"],
  ["dare", "dát", "slovesa"],
  ["cercare", "hledat", "slovesa"],
  ["trovare", "najít", "slovesa"],
  ["aspettare", "čekat", "slovesa"],
  ["tornare", "vrátit se", "slovesa"],
  ["partire", "odjet", "slovesa"],
  ["arrivare", "přijet", "slovesa"],
  ["aprire", "otevřít", "slovesa"],
  ["chiudere", "zavřít", "slovesa"],
  ["chiedere", "zeptat se", "slovesa"],
  ["rispondere", "odpovědět", "slovesa"],
  ["aiutare", "pomoci", "slovesa"],
  ["vivere", "žít", "slovesa"],
  ["chiamare", "zavolat", "slovesa"],
  ["scegliere", "vybrat", "slovesa"],
  ["il pane", "chléb", "jídlo"],
  ["il burro", "máslo", "jídlo"],
  ["il formaggio", "sýr", "jídlo"],
  ["il prosciutto", "šunka", "jídlo"],
  ["l’uovo", "vejce", "jídlo"],
  ["la carne", "maso", "jídlo"],
  ["il pollo", "kuře", "jídlo"],
  ["il pesce", "ryba", "jídlo"],
  ["il riso", "rýže", "jídlo"],
  ["la pasta", "těstoviny", "jídlo"],
  ["la verdura", "zelenina", "jídlo"],
  ["la frutta", "ovoce", "jídlo"],
  ["la mela", "jablko", "jídlo"],
  ["l’arancia", "pomeranč", "jídlo"],
  ["il limone", "citron", "jídlo"],
  ["il pomodoro", "rajče", "jídlo"],
  ["la patata", "brambora", "jídlo"],
  ["la cipolla", "cibule", "jídlo"],
  ["l’aglio", "česnek", "jídlo"],
  ["l’insalata", "salát", "jídlo"],
  ["il sale", "sůl", "jídlo"],
  ["il pepe", "pepř", "jídlo"],
  ["l’olio d’oliva", "olivový olej", "jídlo"],
  ["lo zucchero", "cukr", "jídlo"],
  ["il gelato", "zmrzlina", "jídlo"],
  ["la colazione", "snídaně", "jídlo"],
  ["il pranzo", "oběd", "jídlo"],
  ["la cena", "večeře", "jídlo"],
  ["ho fame", "mám hlad", "jídlo"],
  ["ho sete", "mám žízeň", "jídlo"],
  ["l’acqua", "voda", "kavárna"],
  ["il latte", "mléko", "kavárna"],
  ["il tè", "čaj", "kavárna"],
  ["il caffè", "káva", "kavárna"],
  ["il succo di frutta", "ovocný džus", "kavárna"],
  ["la spremuta d’arancia", "čerstvě vymačkaná pomerančová šťáva", "kavárna"],
  ["il cornetto", "sladký rohlík", "kavárna"],
  ["senza zucchero", "bez cukru", "kavárna"],
  ["da portare via", "s sebou", "kavárna"],
  ["posso sedermi qui?", "můžu si tady sednout?", "kavárna"],
  ["un tavolo per due", "stůl pro dva", "restaurace"],
  ["posso vedere il menù?", "můžu vidět jídelní lístek?", "restaurace"],
  ["cosa mi consiglia?", "co mi doporučujete?", "restaurace"],
  ["vorrei ordinare", "chtěl bych si objednat", "restaurace"],
  ["senza glutine", "bez lepku", "restaurace"],
  ["acqua frizzante", "perlivá voda", "restaurace"],
  ["il vino bianco", "bílé víno", "restaurace"],
  ["il vino rosso", "červené víno", "restaurace"],
  ["la birra", "pivo", "restaurace"],
  ["il bicchiere", "sklenice", "restaurace"],
  ["la forchetta", "vidlička", "restaurace"],
  ["il coltello", "nůž", "restaurace"],
  ["il cucchiaio", "lžíce", "restaurace"],
  ["buon appetito!", "dobrou chuť!", "restaurace"],
  ["è delizioso", "je to výborné", "restaurace"],
  ["il negozio", "obchod", "nakupování"],
  ["il mercato", "trh", "nakupování"],
  ["il supermercato", "supermarket", "nakupování"],
  ["il prezzo", "cena", "nakupování"],
  ["lo sconto", "sleva", "nakupování"],
  ["la cassa", "pokladna", "nakupování"],
  ["lo scontrino", "účtenka", "nakupování"],
  ["i contanti", "hotovost", "nakupování"],
  ["la carta di credito", "kreditní karta", "nakupování"],
  ["posso pagare con la carta?", "můžu platit kartou?", "nakupování"],
  ["è troppo caro", "je to moc drahé", "nakupování"],
  ["posso provarlo?", "můžu si to vyzkoušet?", "nakupování"],
  ["la taglia", "velikost oblečení", "nakupování"],
  ["lo prendo", "beru to", "nakupování"],
  ["sto solo guardando", "jen se dívám", "nakupování"],
  ["il treno", "vlak", "cestování"],
  ["l’autobus", "autobus", "cestování"],
  ["la fermata", "zastávka", "cestování"],
  ["il binario", "kolej", "cestování"],
  ["l’aeroporto", "letiště", "cestování"],
  ["l’aereo", "letadlo", "cestování"],
  ["la macchina", "auto", "cestování"],
  ["la bicicletta", "kolo", "cestování"],
  ["il passaporto", "cestovní pas", "cestování"],
  ["la valigia", "kufr", "cestování"],
  ["il bagaglio", "zavazadlo", "cestování"],
  ["la partenza", "odjezd", "cestování"],
  ["l’arrivo", "příjezd", "cestování"],
  ["andata e ritorno", "tam a zpět", "cestování"],
  ["solo andata", "jen tam", "cestování"],
  ["a che ora parte il treno?", "v kolik jede vlak?", "cestování"],
  ["il treno è in ritardo", "vlak má zpoždění", "cestování"],
  ["dove devo scendere?", "kde mám vystoupit?", "cestování"],
  ["è libero questo posto?", "je tohle místo volné?", "cestování"],
  ["quanto dura il viaggio?", "jak dlouho trvá cesta?", "cestování"],
  ["a destra", "doprava", "orientace"],
  ["a sinistra", "doleva", "orientace"],
  ["sempre dritto", "pořád rovně", "orientace"],
  ["qui", "tady", "orientace"],
  ["lì", "tam", "orientace"],
  ["vicino", "blízko", "orientace"],
  ["lontano", "daleko", "orientace"],
  ["davanti a", "před", "orientace"],
  ["dietro", "za", "orientace"],
  ["accanto a", "vedle", "orientace"],
  ["la strada", "silnice", "orientace"],
  ["la piazza", "náměstí", "orientace"],
  ["il centro", "centrum", "orientace"],
  ["il ponte", "most", "orientace"],
  ["come arrivo in centro?", "jak se dostanu do centra?", "orientace"],
  ["l’albergo", "hotel", "ubytování"],
  ["la camera", "pokoj", "ubytování"],
  ["la chiave", "klíč", "ubytování"],
  ["il letto", "postel", "ubytování"],
  ["la doccia", "sprcha", "ubytování"],
  ["l’asciugamano", "ručník", "ubytování"],
  ["l’ascensore", "výtah", "ubytování"],
  ["ho una prenotazione", "mám rezervaci", "ubytování"],
  ["la colazione è inclusa?", "je snídaně v ceně?", "ubytování"],
  ["qual è la password del Wi-Fi?", "jaké je heslo k Wi-Fi?", "ubytování"],
  ["la famiglia", "rodina", "rodina"],
  ["la madre", "matka", "rodina"],
  ["il padre", "otec", "rodina"],
  ["i genitori", "rodiče", "rodina"],
  ["il figlio", "syn", "rodina"],
  ["la figlia", "dcera", "rodina"],
  ["il fratello", "bratr", "rodina"],
  ["la sorella", "sestra", "rodina"],
  ["la nonna", "babička", "rodina"],
  ["il nonno", "dědeček", "rodina"],
  ["il marito", "manžel", "rodina"],
  ["la moglie", "manželka", "rodina"],
  ["il bambino", "chlapec", "rodina"],
  ["l’amico", "kamarád", "rodina"],
  ["l’amica", "kamarádka", "rodina"],
  ["grande", "velký", "vlastnosti"],
  ["piccolo", "malý", "vlastnosti"],
  ["buono", "dobrý", "vlastnosti"],
  ["cattivo", "špatný", "vlastnosti"],
  ["bello", "krásný", "vlastnosti"],
  ["brutto", "ošklivý", "vlastnosti"],
  ["nuovo", "nový", "vlastnosti"],
  ["vecchio", "starý", "vlastnosti"],
  ["caldo", "teplý", "vlastnosti"],
  ["freddo", "studený", "vlastnosti"],
  ["facile", "snadný", "vlastnosti"],
  ["difficile", "obtížný", "vlastnosti"],
  ["veloce", "rychlý", "vlastnosti"],
  ["lento", "pomalý", "vlastnosti"],
  ["importante", "důležitý", "vlastnosti"],
  ["aiuto!", "pomoc!", "pomoc"],
  ["ho bisogno di aiuto", "potřebuji pomoc", "pomoc"],
  ["non mi sento bene", "necítím se dobře", "pomoc"],
  ["mi fa male la testa", "bolí mě hlava", "pomoc"],
  ["la farmacia", "lékárna", "pomoc"],
  ["il medico", "lékař", "pomoc"],
  ["l’ospedale", "nemocnice", "pomoc"],
  ["chiami un’ambulanza!", "zavolejte sanitku!", "pomoc"],
  ["ho perso il telefono", "ztratil jsem telefon", "pomoc"],
  ["dov’è la polizia?", "kde je policie?", "pomoc"],
  ["ho perso i documenti", "ztratil jsem doklady", "pomoc"],
];
export const starter = [...originalStarter, ...beginnerPack];

export function initialState() {
  return {
    version: 1,
    beginnerPackAdded: true,
    cards: starter.map((x) => makeCard(...x)),
    history: [],
  };
}

export function addBeginnerPack(state) {
  if (state.beginnerPackAdded) return state;
  const seen = new Set(state.cards.map(pairKey));
  const additions = beginnerPack
    .filter(([it, cs]) => !seen.has(pairKey({ it, cs })))
    .map((row) => makeCard(...row));
  if (state.cards.length + additions.length > 50000) return state;
  return {
    ...state,
    beginnerPackAdded: true,
    cards: [...state.cards, ...additions],
  };
}

export function exportWords(cards) {
  return cards
    .map(({ it, cs, category }) => {
      const fields = [it, cs, category];
      const separator = fields.some(
        (field) => field.includes("|") || field.startsWith("```"),
      )
        ? "\t"
        : " | ";
      return fields.join(separator);
    })
    .join("\n");
}
export function parseImport(text, existing = []) {
  const seen = new Set(existing.map(pairKey));
  const cards = [];
  const errors = [];
  let duplicates = 0;
  text.split(/\r?\n/).forEach((line, index) => {
    const s = line.trim();
    const tabs = line.includes("\t");
    if (!s || (!tabs && s.startsWith("```"))) return;
    const parts = line.split(tabs ? "\t" : "|").map(clean);
    if (
      parts.length < 2 ||
      parts.length > 3 ||
      !parts[0] ||
      !parts[1] ||
      parts[0].length > 300 ||
      parts[1].length > 300 ||
      (parts[2] || "").length > 60
    ) {
      errors.push(index + 1);
      return;
    }
    const c = makeCard(...parts);
    const key = pairKey(c);
    if (seen.has(key)) {
      duplicates++;
      return;
    }
    seen.add(key);
    cards.push(c);
  });
  return { cards, errors, duplicates };
}
export function distance(a, b) {
  a = Array.from(a);
  b = Array.from(b);
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 0; i < a.length; i++) {
    let next = [i + 1];
    for (let j = 0; j < b.length; j++)
      next[j + 1] = Math.min(
        next[j] + 1,
        row[j + 1] + 1,
        row[j] + (a[i] === b[j] ? 0 : 1),
      );
    row = next;
  }
  return row[b.length];
}
export function judge(answer, expected) {
  const a = normalize(answer),
    b = normalize(expected);
  if (a === b) return "correct";
  if (!a) return "wrong";
  const d = distance(a, b);
  return d <= (b.length >= 9 ? 2 : 1) && b.length >= 4 ? "almost" : "wrong";
}
export function pickCard(cards, previousId = null, random = Math.random) {
  let pool = cards.filter((c) => c.id !== previousId);
  if (!pool.length) pool = cards;
  if (!pool.length) return null;
  const weight = (c) => ({ again: 7, hard: 4, new: 3, good: 1 })[c.rating] || 3;
  let point = random() * pool.reduce((n, c) => n + weight(c), 0);
  for (const c of pool) {
    point -= weight(c);
    if (point < 0) return c;
  }
  return pool.at(-1);
}
export function choicesFor(card, cards, field, random = Math.random) {
  const map = new Map();
  for (const c of cards)
    if (normalize(c[field]) !== normalize(card[field]))
      map.set(normalize(c[field]), c[field]);
  let wrong = [...map.values()];
  shuffle(wrong, random);
  let result = [card[field], ...wrong.slice(0, 3)];
  return shuffle(result, random);
}
export function shuffle(a, random = Math.random) {
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function dayKey(time = Date.now()) {
  const d = new Date(time);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function validateState(x) {
  if (
    !x ||
    x.version !== 1 ||
    !Array.isArray(x.cards) ||
    !Array.isArray(x.history) ||
    x.cards.length > 50000 ||
    x.history.length > 200000
  )
    throw Error("Neplatný formát zálohy.");
  const ids = new Set();
  const cards = x.cards.map((c) => {
    if (
      !c ||
      typeof c.id !== "string" ||
      !c.id ||
      ids.has(c.id) ||
      typeof c.it !== "string" ||
      typeof c.cs !== "string" ||
      typeof c.category !== "string" ||
      !clean(c.it) ||
      !clean(c.cs) ||
      c.it.length > 300 ||
      c.cs.length > 300 ||
      c.category.length > 60 ||
      !["new", "again", "hard", "good"].includes(c.rating) ||
      !Number.isSafeInteger(c.reviews) ||
      c.reviews < 0 ||
      !Number.isFinite(c.lastReviewed) ||
      c.lastReviewed < 0
    )
      throw Error("Záloha obsahuje neplatnou kartičku.");
    ids.add(c.id);
    return {
      ...makeCard(c.it, c.cs, c.category),
      id: c.id,
      rating: c.rating,
      reviews: c.reviews,
      lastReviewed: c.lastReviewed,
    };
  });
  const history = x.history.map((h) => {
    if (
      !h ||
      typeof h.cardId !== "string" ||
      !Number.isFinite(h.time) ||
      h.time < 0 ||
      !["again", "hard", "good"].includes(h.rating) ||
      !["flash", "write", "choice"].includes(h.mode) ||
      !["it-cs", "cs-it"].includes(h.direction) ||
      ![null, "correct", "almost", "wrong"].includes(h.result)
    )
      throw Error("Záloha obsahuje neplatný pokrok.");
    return {
      cardId: h.cardId,
      time: h.time,
      rating: h.rating,
      mode: h.mode,
      direction: h.direction,
      result: h.result,
    };
  });
  return {
    version: 1,
    beginnerPackAdded: x.beginnerPackAdded === true,
    cards,
    history,
  };
}
