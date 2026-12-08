/* ==========================================================================
   TC·S — BOTANICAL STUDIO | THE COLOR ARCHIVE (V2)
   ========================================================================== */

const CURATED_PALETTES = [
  {
    id: "nocturne-botanique",
    title: "Nocturne Botanique",
    category: "nocturne",
    colors: ["#181022", "#3C1652", "#833EA6", "#8C7095", "#D8C7DF"],
    tip: {
      fr: "Idéale pour une identité éditoriale sombre : utilisez #181022 en arrière-plan et #833EA6 sur les accents.",
      en: "Ideal for dark editorial branding: use #181022 as background and #833EA6 for key accents.",
      es: "Ideal para identidad editorial oscura: usa #181022 de fondo y #833EA6 en los acentos."
    },
    usage: {
      fr: "Branding luxe, papeterie, couverture de livre, UI mode sombre",
      en: "Luxury branding, stationery, book covers, dark mode UI",
      es: "Branding de lujo, papelería, portadas de libros, interfaz oscura"
    },
    moodCaptions: {
      fr: ["Pétales d'iris nocturne", "Velours prune profond", "Brume lavande au crépuscule"],
      en: ["Night iris petals", "Deep plum velvet", "Dusk lavender mist"],
      es: ["Pétalos de iris nocturno", "Terciopelo ciruela profundo", "Bruma lavanda al anochecer"]
    }
  },
  {
    id: "olive-black-honey",
    title: "Olive Black & Honey",
    category: "mineral",
    colors: ["#141712", "#3E4128", "#7B7F4E", "#C99A3B", "#EFE6D2"],
    tip: {
      fr: "Associez le vert mousse profond (#3E4128) à la chaleur dorée du miel (#C99A3B) sur fond lin clair (#EFE6D2).",
      en: "Pair deep moss olive (#3E4128) with warm honey gold (#C99A3B) over warm linen (#EFE6D2).",
      es: "Combina el verde oliva profundo (#3E4128) con la calidez dorada (#C99A3B) sobre lino claro (#EFE6D2)."
    },
    usage: {
      fr: "Décoration intérieure, céramique artisanale, packaging botanique",
      en: "Interior styling, artisan ceramics, botanical packaging",
      es: "Decoración de interiores, cerámica artesanal, packaging botánico"
    },
    moodCaptions: {
      fr: ["Feuillage d'olivier sauvage", "Miel ambré & laiton", "Lin brut naturel"],
      en: ["Wild olive foliage", "Amber honey & brass", "Raw natural linen"],
      es: ["Follaje de olivo silvestre", "Miel ambarina y latón", "Lino crudo natural"]
    }
  },
  {
    id: "terracotta-hibiscus",
    title: "Terracotta Hibiscus",
    category: "terracotta",
    colors: ["#2B1412", "#7C2D27", "#C65D47", "#E5987E", "#F6E7DC"],
    tip: {
      fr: "Parfaite pour les marques solaires : équilibrez l'argile cuite (#C65D47) avec la douceur sable (#F6E7DC).",
      en: "Great for sun-drenched brands: balance baked clay (#C65D47) with soft sand (#F6E7DC).",
      es: "Perfecta para marcas cálidas: equilibra la arcilla (#C65D47) con arena suave (#F6E7DC)."
    },
    usage: {
      fr: "Mode été, cosmétique naturelle, photographie lifestyle",
      en: "Summer fashion, natural skincare, lifestyle photography",
      es: "Moda de verano, cosmética natural, fotografía lifestyle"
    },
    moodCaptions: {
      fr: ["Fleur d'hibiscus rouge", "Terre cuite au soleil", "Sable chaud du désert"],
      en: ["Red hibiscus bloom", "Sunlit terracotta clay", "Warm desert sand"],
      es: ["Flor de hibisco rojo", "Terracota al sol", "Arena cálida del desierto"]
    }
  },
  {
    id: "dusty-rose-sage",
    title: "Dusty Rose & Sage",
    category: "floral",
    colors: ["#2D3530", "#6E8275", "#B7C4B9", "#C98D96", "#F5ECEE"],
    tip: {
      fr: "Un contraste apaisant entre sauge argentée (#6E8275) et rose ancien (#C98D96) pour des visuels délicats.",
      en: "A calming contrast between silvery sage (#6E8275) and antique rose (#C98D96) for delicate visuals.",
      es: "Un contraste sereno entre salvia plateada (#6E8275) y rosa antiguo (#C98D96)."
    },
    usage: {
      fr: "Papeterie de mariage, illustration florale, blogs créatifs",
      en: "Wedding stationery, floral illustration, creative blogs",
      es: "Papelería de bodas, ilustración floral, blogs creativos"
    },
    moodCaptions: {
      fr: ["Feuilles de sauge séchée", "Pétales de rose ancienne", "Porcelaine rosée"],
      en: ["Dried sage leaves", "Antique rose petals", "Blush porcelain"],
      es: ["Hojas de salvia seca", "Pétalos de rosa antigua", "Porcelana rosada"]
    }
  },
  {
    id: "midnight-vivid-violet",
    title: "Midnight & Vivid Violet",
    category: "nocturne",
    colors: ["#0E0D1B", "#26214A", "#5C3DC2", "#9D7CE8", "#E6DFFF", "#334756"],
    tip: {
      fr: "Palette à 6 nuances : utilisez le bleu ardoise (#334756) pour tempérer l'énergie du violet électrique (#5C3DC2).",
      en: "6-color palette: use slate blue (#334756) to ground the energy of electric violet (#5C3DC2).",
      es: "Paleta de 6 tonos: usa el azul pizarra (#334756) para equilibrar el violeta (#5C3DC2)."
    },
    usage: {
      fr: "Design digital, pochettes musicales, affiches contemporaines",
      en: "Digital design, album covers, contemporary posters",
      es: "Diseño digital, portadas musicales, carteles contemporáneos"
    },
    moodCaptions: {
      fr: ["Ciel de minuit", "Orchidée électrique", "Brume d'ardoise"],
      en: ["Midnight sky", "Electric orchid", "Slate mist"],
      es: ["Cielo de medianoche", "Orquídea eléctrica", "Bruma de pizarra"]
    }
  }
];

const I18N = {
  fr: {
    tagline: "The Color Archive — Collecting colors, one mood at a time",
    navArchive: "Archive",
    navStudio: "Studio & Lab",
    navSaved: "Mes Palettes",
    navAbout: "À propos",
    heroEyebrow: "ARCHIVE CHROMATIQUE CURATÉE",
    heroTitle: "Des harmonies botaniques pensées pour vos projets créatifs.",
    heroDesc: "Explorez des nuanciers inspirés par les fleurs sombres, les terres minérales et la lumière naturelle. Copiez les codes HEX, RGB ou CMYK en un clic, composez vos propres palettes ou extrayez les teintes de vos images.",
    heroCtaPrimary: "Explorer l'archive",
    heroCtaSecondary: "Créer une palette",
    archiveEyebrow: "COLLECTIONS & MOODBOARDS",
    archiveTitle: "L'Archive Chromatique",
    searchPlaceholder: "Rechercher une ambiance, couleur, code HEX...",
    catAll: "Toutes",
    catNocturne: "Nocturne & Prune",
    catTerracotta: "Terre & Solaire",
    catFloral: "Floral & Doux",
    catMineral: "Minéral & Forêt",
    studioEyebrow: "ATELIER INTERACTIF",
    studioTitle: "Composez, extrayez et testez vos couleurs",
    genTitle: "Générateur & Éditeur sur mesure",
    genDesc: "Verrouillez (🔒) une nuance que vous aimez, cliquez sur une couleur pour l'ajuster, puis régénérez le reste.",
    customNamePlaceholder: "Nom de votre palette (ex: Velvet Dusk)",
    btnGenerate: "Nouvelle harmonie",
    btnSavePalette: "Enregistrer",
    btnShareLink: "Copier le lien",
    extractTitle: "Extraire d'une image de référence",
    extractDesc: "Importez une photo ou une épingle Pinterest pour en extraire automatiquement 5 couleurs.",
    uploadLabel: "+ Choisir une image (JPG, PNG, WebP)",
    btnLoadToEditor: "Charger dans l'éditeur",
    contrastTitle: "Laboratoire de Contraste",
    bgLabel: "Fond",
    textLabel: "Texte",
    contrastSample: "Aperçu de lisibilité pour vos titres, cartes et interfaces.",
    savedEyebrow: "ESPACE PERSONNEL LOCAL",
    savedTitle: "Mes Palettes Enregistrées",
    savedSubtitle: "Vos créations et favoris sont conservés directement dans ce navigateur, sans compte requis.",
    btnExportBackup: "Sauvegarde (.json)",
    btnImportBackup: "Importer (.json)",
    aboutEyebrow: "À PROPOS DU STUDIO",
    aboutP1: "Botanical Studio est né d'une passion pour l'observation des couleurs naturelles : la profondeur d'un pétale nocturne, la chaleur de la terre cuite après la pluie, ou la douceur poudrée d'une sauge séchée.",
    aboutP2: "Chaque palette de l'archive est composée manuellement à partir de photographies de référence, puis accompagnée de repères pratiques (dominante, accent, support) pour aider graphistes, décorateurs, créateurs de contenu et amoureux de design à bâtir des univers cohérents.",
    guideTitle: "Comment utiliser une palette (Règle 60 · 30 · 10)",
    guideRule1Title: "60 % — Teinte dominante :",
    guideRule1Desc: "La couleur la plus calme ou profonde (fond, mur, arrière-plan éditorial) qui pose l'atmosphère.",
    guideRule2Title: "30 % — Teinte secondaire :",
    guideRule2Desc: "Une nuance intermédiaire qui structure les cartes, textiles, typographies ou blocs visuels.",
    guideRule3Title: "10 % — Accent botanique :",
    guideRule3Desc: "La couleur la plus vibrante ou lumineuse, réservée aux détails clés, boutons et points focaux.",
    btnMoodboard: "Moodboard & Conseils",
    btnPng: "Carte PNG",
    btnSave: "Favori",
    btnSaved: "Enregistrée",
    btnDelete: "Supprimer",
    emptySaved: "Aucune palette enregistrée pour l'instant. Cliquez sur « Favori » sur une palette ou créez la vôtre dans le Studio !",
    copiedMsg: "Copié :",
    savedToast: "Palette enregistrée dans votre navigateur !",
    linkCopied: "Lien de partage copié dans le presse-papiers !"
  },
  en: {
    tagline: "The Color Archive — Collecting colors, one mood at a time",
    navArchive: "Archive",
    navStudio: "Studio & Lab",
    navSaved: "My Palettes",
    navAbout: "About",
    heroEyebrow: "CURATED COLOR ARCHIVE",
    heroTitle: "Botanical color harmonies crafted for your creative projects.",
    heroDesc: "Explore palettes inspired by dark blooms, mineral earth, and natural light. Copy HEX, RGB, or CMYK codes in one click, build your own palettes, or extract hues from reference images.",
    heroCtaPrimary: "Explore Archive",
    heroCtaSecondary: "Create a Palette",
    archiveEyebrow: "COLLECTIONS & MOODBOARDS",
    archiveTitle: "The Color Archive",
    searchPlaceholder: "Search mood, color, HEX code...",
    catAll: "All",
    catNocturne: "Nocturne & Plum",
    catTerracotta: "Earth & Solar",
    catFloral: "Floral & Soft",
    catMineral: "Mineral & Forest",
    studioEyebrow: "INTERACTIVE WORKSHOP",
    studioTitle: "Compose, extract, and test your colors",
    genTitle: "Custom Generator & Editor",
    genDesc: "Lock (🔒) any shade you love, click a swatch to fine-tune it, and regenerate the rest.",
    customNamePlaceholder: "Palette name (e.g. Velvet Dusk)",
    btnGenerate: "New Harmony",
    btnSavePalette: "Save Palette",
    btnShareLink: "Copy Share Link",
    extractTitle: "Extract from Reference Image",
    extractDesc: "Upload a photo or Pinterest pin to automatically extract 5 dominant colors.",
    uploadLabel: "+ Choose an image (JPG, PNG, WebP)",
    btnLoadToEditor: "Load into Editor",
    contrastTitle: "Contrast Lab",
    bgLabel: "Background",
    textLabel: "Text",
    contrastSample: "Readability preview for your headings, cards, and interfaces.",
    savedEyebrow: "LOCAL PERSONAL SPACE",
    savedTitle: "My Saved Palettes",
    savedSubtitle: "Your creations and favorites are stored directly in this browser—no account required.",
    btnExportBackup: "Backup (.json)",
    btnImportBackup: "Import (.json)",
    aboutEyebrow: "ABOUT THE STUDIO",
    aboutP1: "Botanical Studio was born from observing natural colors: the velvet depth of a night bloom, the warmth of terracotta after rain, and the powdery calm of dried sage.",
    aboutP2: "Each palette in the archive is manually curated from reference imagery and paired with practical styling notes (dominant, secondary, accent) to help designers and creators build cohesive visual worlds.",
    guideTitle: "How to Style a Palette (60 · 30 · 10 Rule)",
    guideRule1Title: "60% — Dominant Hue:",
    guideRule1Desc: "The calmest or deepest shade (background, wall, editorial canvas) that sets the mood.",
    guideRule2Title: "30% — Secondary Hue:",
    guideRule2Desc: "A supporting mid-tone that structures cards, textiles, typography, or layout blocks.",
    guideRule3Title: "10% — Botanical Accent:",
    guideRule3Desc: "The most luminous or vibrant shade, reserved for key details, buttons, and focal points.",
    btnMoodboard: "Moodboard & Tips",
    btnPng: "PNG Card",
    btnSave: "Save",
    btnSaved: "Saved",
    btnDelete: "Delete",
    emptySaved: "No saved palettes yet. Click 'Save' on any archive palette or build your own in the Studio!",
    copiedMsg: "Copied:",
    savedToast: "Palette saved in your browser!",
    linkCopied: "Shareable link copied to clipboard!"
  },
  es: {
    tagline: "The Color Archive — Collecting colors, one mood at a time",
    navArchive: "Archivo",
    navStudio: "Estudio & Lab",
    navSaved: "Mis Paletas",
    navAbout: "Acerca de",
    heroEyebrow: "ARCHIVO CROMÁTICO CURADO",
    heroTitle: "Armonías botánicas pensadas para tus proyectos creativos.",
    heroDesc: "Explora paletas inspiradas en flores nocturnas, tierras minerales y luz natural. Copia códigos HEX, RGB o CMYK en un clic, crea tus propias paletas o extrae tonos de tus imágenes.",
    heroCtaPrimary: "Explorar archivo",
    heroCtaSecondary: "Crear paleta",
    archiveEyebrow: "COLECCIONES Y MOODBOARDS",
    archiveTitle: "El Archivo Cromático",
    searchPlaceholder: "Buscar ambiente, color, código HEX...",
    catAll: "Todas",
    catNocturne: "Nocturno y Ciruela",
    catTerracotta: "Tierra y Solar",
    catFloral: "Floral y Suave",
    catMineral: "Mineral y Bosque",
    studioEyebrow: "TALLER INTERACTIVO",
    studioTitle: "Compón, extrae y prueba tus colores",
    genTitle: "Generador y Editor a medida",
    genDesc: "Bloquea (🔒) un tono que te guste, haz clic en un color para ajustarlo y regenera el resto.",
    customNamePlaceholder: "Nombre de tu paleta (ej: Velvet Dusk)",
    btnGenerate: "Nueva armonía",
    btnSavePalette: "Guardar",
    btnShareLink: "Copiar enlace",
    extractTitle: "Extraer de imagen de referencia",
    extractDesc: "Sube una foto o pin de Pinterest para extraer automáticamente 5 colores dominantes.",
    uploadLabel: "+ Elegir imagen (JPG, PNG, WebP)",
    btnLoadToEditor: "Cargar en el editor",
    contrastTitle: "Laboratorio de Contraste",
    bgLabel: "Fondo",
    textLabel: "Texto",
    contrastSample: "Vista previa de legibilidad para tus títulos, tarjetas e interfaces.",
    savedEyebrow: "ESPACIO PERSONAL LOCAL",
    savedTitle: "Mis Paletas Guardadas",
    savedSubtitle: "Tus creaciones y favoritos se guardan directamente en este navegador, sin crear cuenta.",
    btnExportBackup: "Respaldo (.json)",
    btnImportBackup: "Importar (.json)",
    aboutEyebrow: "SOBRE EL ESTUDIO",
    aboutP1: "Botanical Studio nació de observar los colores naturales: la profundidad de un pétalo nocturno, la calidez de la terracota tras la lluvia y la calma de la salvia seca.",
    aboutP2: "Cada paleta del archivo se compone manualmente a partir de imágenes de referencia y se acompaña de consejos prácticos para ayudar a diseñadores y creadores a construir universos coherentes.",
    guideTitle: "Cómo usar una paleta (Regla 60 · 30 · 10)",
    guideRule1Title: "60 % — Tono dominante:",
    guideRule1Desc: "El color más sereno o profundo (fondo, pared, lienzo editorial) que define la atmósfera.",
    guideRule2Title: "30 % — Tono secundario:",
    guideRule2Desc: "Un matiz intermedio que estructura tarjetas, textiles, tipografía o bloques visuales.",
    guideRule3Title: "10 % — Acento botánico:",
    guideRule3Desc: "El color más vibrante o luminoso, reservado para detalles clave y puntos focales.",
    btnMoodboard: "Moodboard y Consejos",
    btnPng: "Tarjeta PNG",
    btnSave: "Guardar",
    btnSaved: "Guardada",
    btnDelete: "Eliminar",
    emptySaved: "Aún no tienes paletas guardadas. Haz clic en «Guardar» en cualquier paleta o crea la tuya en el Estudio.",
    copiedMsg: "Copiado:",
    savedToast: "¡Paleta guardada en tu navegador!",
    linkCopied: "¡Enlace para compartir copiado!"
  }
};

/* ---------- STATE ---------- */
const STORAGE_KEY = "tcs_botanical_saved_v2";
const THEME_KEY = "tcs_botanical_theme";

let currentLang = localStorage.getItem("tcs_lang") || (navigator.language.startsWith("en") ? "en" : navigator.language.startsWith("es") ? "es" : "fr");
let currentCategory = "all";
let searchQuery = "";
let savedPalettes = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

let editorSlots = [
  { hex: "#23172E", locked: false },
  { hex: "#5A2D78", locked: false },
  { hex: "#9E66B8", locked: false },
  { hex: "#C8A47E", locked: false }
];

/* ---------- COLOR UTILITIES ---------- */
function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function rgbToHex(r, g, b) {
  return "#" + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("").toUpperCase();
}

function rgbToCmyk({ r, g, b }) {
  const r1 = r / 255, g1 = g / 255, b1 = b / 255;
  const k = 1 - Math.max(r1, g1, b1);
  if (k === 1) return "0, 0, 0, 100";
  const c = Math.round(((1 - r1 - k) / (1 - k)) * 100);
  const m = Math.round(((1 - g1 - k) / (1 - k)) * 100);
  const y = Math.round(((1 - b1 - k) / (1 - k)) * 100);
  return `${c}, ${m}, ${y}, ${Math.round(k * 100)}`;
}

function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = n => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

function getLuminance({ r, g, b }) {
  const [rs, gs, bs] = [r, g, b].map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function getContrastRatio(hex1, hex2) {
  const l1 = getLuminance(hexToRgb(hex1));
  const l2 = getLuminance(hexToRgb(hex2));
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/* ---------- TOAST & COPY ---------- */
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`${I18N[currentLang].copiedMsg} ${text}`);
  });
}

/* ---------- RENDER ARCHIVE & HERO ---------- */
function createPaletteCard(palette, isSavedSection = false) {
  const t = I18N[currentLang];
  const isSaved = savedPalettes.some(p => p.id === palette.id);
  const tipText = palette.tip ? (palette.tip[currentLang] || palette.tip.fr) : "";

  const card = document.createElement("article");
  card.className = "palette-card";

  const strip = document.createElement("div");
  strip.className = "swatch-strip";
  palette.colors.forEach(hex => {
    const sw = document.createElement("div");
    sw.className = "swatch";
    sw.style.backgroundColor = hex;
    sw.title = `Click to copy ${hex}`;
    sw.innerHTML = `<span class="swatch-code">${hex}</span>`;
    sw.addEventListener("click", () => copyText(hex));
    strip.appendChild(sw);
  });

  const body = document.createElement("div");
  body.className = "card-body";
  body.innerHTML = `
    <div class="card-title-row">
      <h3>${palette.title}</h3>
      <span class="badge-tag">${palette.colors.length} colors</span>
    </div>
    ${tipText ? `<p class="card-tip">${tipText}</p>` : ""}
    <div class="card-actions">
      <div class="action-group">
        <button type="button" class="mini-btn" data-action="detail">${t.btnMoodboard}</button>
        <button type="button" class="mini-btn" data-action="png">${t.btnPng}</button>
        <button type="button" class="mini-btn" data-action="share">🔗</button>
      </div>
      <div class="action-group">
        ${isSavedSection
          ? `<button type="button" class="mini-btn" data-action="delete">${t.btnDelete}</button>`
          : `<button type="button" class="mini-btn ${isSaved ? "active" : ""}" data-action="save">${isSaved ? t.btnSaved : t.btnSave}</button>`
        }
      </div>
    </div>
  `;

  body.querySelector('[data-action="detail"]').addEventListener("click", () => openMoodboardModal(palette));
  body.querySelector('[data-action="png"]').addEventListener("click", () => exportPalettePng(palette));
  body.querySelector('[data-action="share"]').addEventListener("click", () => sharePaletteUrl(palette));

  const saveBtn = body.querySelector('[data-action="save"]');
  if (saveBtn) {
    saveBtn.addEventListener("click", () => toggleSavePalette(palette));
  }

  const delBtn = body.querySelector('[data-action="delete"]');
  if (delBtn) {
    delBtn.addEventListener("click", () => removeSavedPalette(palette.id));
  }

  card.appendChild(strip);
  card.appendChild(body);
  return card;
}

function renderArchive() {
  const grid = document.getElementById("palettes-grid");
  grid.innerHTML = "";

  const filtered = CURATED_PALETTES.filter(p => {
    const matchCat = currentCategory === "all" || p.category === currentCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q ||
      p.title.toLowerCase().includes(q) ||
      p.colors.some(c => c.toLowerCase().includes(q)) ||
      (p.tip && Object.values(p.tip).some(txt => txt.toLowerCase().includes(q)));
    return matchCat && matchSearch;
  });

  filtered.forEach(p => grid.appendChild(createPaletteCard(p, false)));

  const heroSlot = document.getElementById("hero-featured-card");
  heroSlot.innerHTML = "";
  heroSlot.appendChild(createPaletteCard(CURATED_PALETTES[0], false));
}

function renderSaved() {
  const grid = document.getElementById("saved-grid");
  const countEl = document.getElementById("saved-count");
  countEl.textContent = savedPalettes.length;
  grid.innerHTML = "";

  if (savedPalettes.length === 0) {
    grid.innerHTML = `<p class="muted">${I18N[currentLang].emptySaved}</p>`;
    return;
  }

  savedPalettes.forEach(p => grid.appendChild(createPaletteCard(p, true)));
}

/* ---------- SAVE, SHARE & EXPORT PNG ---------- */
function persistSaved() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(savedPalettes));
  renderSaved();
  renderArchive();
}

function toggleSavePalette(palette) {
  const exists = savedPalettes.some(p => p.id === palette.id);
  if (exists) {
    savedPalettes = savedPalettes.filter(p => p.id !== palette.id);
  } else {
    savedPalettes.unshift({ ...palette });
    showToast(I18N[currentLang].savedToast);
  }
  persistSaved();
}

function removeSavedPalette(id) {
  savedPalettes = savedPalettes.filter(p => p.id !== id);
  persistSaved();
}

function sharePaletteUrl(palette) {
  const url = new URL(window.location.href.split("?")[0]);
  url.searchParams.set("title", palette.title);
  url.searchParams.set("colors", palette.colors.map(c => c.replace("#", "")).join("-"));
  navigator.clipboard.writeText(url.toString()).then(() => {
    showToast(I18N[currentLang].linkCopied);
  });
}

function checkSharedUrlOnLoad() {
  const params = new URLSearchParams(window.location.search);
  const colorsParam = params.get("colors");
  if (!colorsParam) return;
  const colors = colorsParam.split("-")
    .map(c => "#" + c.replace(/[^0-9A-Fa-f]/g, "").slice(0, 6).toUpperCase())
    .filter(c => c.length === 7);

  if (colors.length >= 2) {
    const title = params.get("title") || "Shared Botanical Palette";
    editorSlots = colors.slice(0, 6).map(hex => ({ hex, locked: true }));
    document.getElementById("custom-palette-name").value = title;
    renderEditorSlots();
    openMoodboardModal({ id: "shared-url", title, colors });
  }
}

function exportPalettePng(palette) {
  const canvas = document.getElementById("export-canvas");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = "#120D18";
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "#F4EDF8";
  ctx.font = "600 44px Georgia, serif";
  ctx.fillText("TC·S  |  Botanical Studio", 72, 105);

  ctx.fillStyle = "#B6A8C2";
  ctx.font = "400 26px sans-serif";
  ctx.fillText(palette.title, 72, 155);

  const topY = 205;
  const bandH = 880;
  const colW = (w - 144) / palette.colors.length;

  palette.colors.forEach((hex, idx) => {
    const x = 72 + idx * colW;
    ctx.fillStyle = hex;
    ctx.fillRect(x, topY, colW, bandH);

    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(x + 12, topY + bandH - 68, colW - 24, 46);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 22px monospace";
    ctx.fillText(hex, x + 24, topY + bandH - 38);
  });

  ctx.fillStyle = "#B6A8C2";
  ctx.font = "400 22px sans-serif";
  ctx.fillText("The Color Archive · Pinterest @tcsis_s", 72, h - 75);

  const link = document.createElement("a");
  link.download = `${palette.title.toLowerCase().replace(/\s+/g, "-")}-tcs.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

/* ---------- MOODBOARD & DETAILS MODAL ---------- */
function openMoodboardModal(palette) {
  const modal = document.getElementById("palette-modal");
  const content = document.getElementById("modal-content");
  const t = I18N[currentLang];

  const tip = palette.tip ? (palette.tip[currentLang] || palette.tip.fr) : t.guideRule1Desc;
  const usage = palette.usage ? (palette.usage[currentLang] || palette.usage.fr) : "Editorial, Branding, Interior";
  const captions = palette.moodCaptions
    ? (palette.moodCaptions[currentLang] || palette.moodCaptions.fr)
    : ["Atmospheric Base", "Botanical Midtone", "Luminous Accent"];

  const c = palette.colors;
  const gradients = [
    `linear-gradient(135deg, ${c[0]}, ${c[1] || c[0]})`,
    `radial-gradient(circle at 30% 30%, ${c[2] || c[1] || c[0]}, ${c[0]})`,
    `linear-gradient(160deg, ${c[c.length - 1]}, ${c[Math.floor(c.length / 2)]})`
  ];

  const rowsHtml = palette.colors.map(hex => {
    const rgb = hexToRgb(hex);
    const cmyk = rgbToCmyk(rgb);
    return `
      <tr>
        <td><span class="color-dot" style="background:${hex}"></span><strong>${hex}</strong></td>
        <td>rgb(${rgb.r}, ${rgb.g}, ${rgb.b})</td>
        <td>cmyk(${cmyk})</td>
        <td><button type="button" class="mini-btn" onclick="copyText('${hex}')">HEX</button></td>
      </tr>
    `;
  }).join("");

  content.innerHTML = `
    <span class="eyebrow">MOODBOARD & GUIDE</span>
    <h2 id="modal-title" style="font-size:2rem;margin-bottom:0.4rem;">${palette.title}</h2>
    <p class="muted" style="margin-bottom:0.8rem;">${tip}</p>
    <p style="font-size:0.86rem;"><strong>Usage :</strong> ${usage}</p>

    <div class="moodboard-grid">
      ${gradients.map((bg, i) => `
        <div class="moodboard-tile" style="background:${bg}">
          <span>${captions[i] || ""}</span>
        </div>
      `).join("")}
    </div>

    <table class="detail-table">
      <tbody>${rowsHtml}</tbody>
    </table>
  `;

  modal.hidden = false;
}

/* ---------- STUDIO EDITOR & GENERATOR ---------- */
function renderEditorSlots() {
  const container = document.getElementById("custom-swatches");
  container.innerHTML = "";

  editorSlots.forEach((slot, idx) => {
    const el = document.createElement("div");
    el.className = "custom-slot";
    el.style.backgroundColor = slot.hex;
    el.innerHTML = `
      <div class="slot-top">
        <button type="button" class="lock-btn" title="Lock">${slot.locked ? "🔒" : "🔓"}</button>
        <input type="color" class="slot-picker" value="${slot.hex}" aria-label="Choisir couleur" />
      </div>
      <span class="slot-hex">${slot.hex}</span>
    `;

    el.querySelector(".lock-btn").addEventListener("click", () => {
      slot.locked = !slot.locked;
      renderEditorSlots();
    });

    el.querySelector(".slot-picker").addEventListener("input", e => {
      slot.hex = e.target.value.toUpperCase();
      el.style.backgroundColor = slot.hex;
      el.querySelector(".slot-hex").textContent = slot.hex;
    });

    container.appendChild(el);
  });
}

function generateBotanicalHarmony() {
  const baseHue = Math.floor(Math.random() * 360);
  editorSlots = editorSlots.map((slot, i) => {
    if (slot.locked) return slot;
    const hue = (baseHue + i * 28 + Math.floor(Math.random() * 14)) % 360;
    const sat = 28 + Math.floor(Math.random() * 36);
    const light = Math.min(86, 14 + i * 14 + Math.floor(Math.random() * 8));
    return { hex: hslToHex(hue, sat, light), locked: false };
  });
  renderEditorSlots();
}

/* ---------- IMAGE EXTRACTOR ---------- */
function setupImageExtractor() {
  const input = document.getElementById("image-upload");
  const canvas = document.getElementById("extract-canvas");
  const ctx = canvas.getContext("2d");
  let lastExtracted = [];

  input.addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        const size = 60;
        canvas.width = size;
        canvas.height = size;
        ctx.drawImage(img, 0, 0, size, size);
        const data = ctx.getImageData(0, 0, size, size).data;

        const buckets = {};
        for (let i = 0; i < data.length; i += 16) {
          const r = Math.round(data[i] / 32) * 32;
          const g = Math.round(data[i + 1] / 32) * 32;
          const b = Math.round(data[i + 2] / 32) * 32;
          const key = `${r},${g},${b}`;
          buckets[key] = (buckets[key] || 0) + 1;
        }

        lastExtracted = Object.entries(buckets)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([rgb]) => {
            const [r, g, b] = rgb.split(",").map(Number);
            return rgbToHex(r, g, b);
          });

        document.getElementById("preview-img").src = ev.target.result;
        const row = document.getElementById("extracted-swatches");
        row.innerHTML = "";
        lastExtracted.forEach(hex => {
          const d = document.createElement("div");
          d.style.backgroundColor = hex;
          d.textContent = hex;
          d.addEventListener("click", () => copyText(hex));
          row.appendChild(d);
        });
        document.getElementById("extract-preview").hidden = false;
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("send-to-editor-btn").addEventListener("click", () => {
    if (!lastExtracted.length) return;
    editorSlots = lastExtracted.map(hex => ({ hex, locked: false }));
    renderEditorSlots();
    showToast(I18N[currentLang].savedToast);
  });
}

/* ---------- CONTRAST LAB ---------- */
function updateContrastLab() {
  const bg = document.getElementById("contrast-bg").value;
  const fg = document.getElementById("contrast-fg").value;
  const box = document.getElementById("contrast-box");
  const score = document.getElementById("contrast-score");

  box.style.backgroundColor = bg;
  box.style.color = fg;

  const ratio = getContrastRatio(bg, fg);
  const level = ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : "Low";
  score.textContent = `${level} · ${ratio.toFixed(1)}:1`;
}

/* ---------- THEME & LANGUAGE ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  document.getElementById("theme-icon").textContent = theme === "dark" ? "☀" : "☾";
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("tcs_lang", lang);
  document.documentElement.lang = lang;

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.placeholder = dict[key];
  });

  renderArchive();
  renderSaved();
}

/* ---------- INIT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(localStorage.getItem(THEME_KEY) || "dark");
  applyLanguage(currentLang);
  renderEditorSlots();
  updateContrastLab();
  setupImageExtractor();
  checkSharedUrlOnLoad();

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.cat;
      renderArchive();
    });
  });

  document.getElementById("search-input").addEventListener("input", e => {
    searchQuery = e.target.value;
    renderArchive();
  });

  document.querySelectorAll("[data-swatch-count]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-swatch-count]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const target = Number(btn.dataset.swatchCount);
      while (editorSlots.length < target) {
        editorSlots.push({ hex: hslToHex(Math.floor(Math.random() * 360), 35, 50), locked: false });
      }
      if (editorSlots.length > target) {
        editorSlots = editorSlots.slice(0, target);
      }
      renderEditorSlots();
    });
  });

  document.getElementById("generate-btn").addEventListener("click", generateBotanicalHarmony);

  document.getElementById("save-custom-btn").addEventListener("click", () => {
    const nameInput = document.getElementById("custom-palette-name");
    const title = nameInput.value.trim() || `Botanical Mix #${savedPalettes.length + 1}`;
    const newPalette = {
      id: "custom-" + Date.now(),
      title,
      colors: editorSlots.map(s => s.hex)
    };
    savedPalettes.unshift(newPalette);
    nameInput.value = "";
    persistSaved();
    showToast(I18N[currentLang].savedToast);
  });

  document.getElementById("share-custom-btn").addEventListener("click", () => {
    const title = document.getElementById("custom-palette-name").value.trim() || "Botanical Studio Mix";
    sharePaletteUrl({ title, colors: editorSlots.map(s => s.hex) });
  });

  document.getElementById("contrast-bg").addEventListener("input", updateContrastLab);
  document.getElementById("contrast-fg").addEventListener("input", updateContrastLab);
  document.getElementById("swap-contrast-btn").addEventListener("click", () => {
    const bg = document.getElementById("contrast-bg");
    const fg = document.getElementById("contrast-fg");
    [bg.value, fg.value] = [fg.value, bg.value];
    updateContrastLab();
  });

  document.getElementById("export-json-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(savedPalettes, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "botanical-studio-palettes.json";
    a.click();
  });

  document.getElementById("import-json-input").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (Array.isArray(imported)) {
          savedPalettes = [...imported, ...savedPalettes];
          persistSaved();
          showToast(I18N[currentLang].savedToast);
        }
      } catch (_) {}
    };
    reader.readAsText(file);
  });

  const modal = document.getElementById("palette-modal");
  document.getElementById("modal-close").addEventListener("click", () => (modal.hidden = true));
  modal.addEventListener("click", e => {
    if (e.target === modal) modal.hidden = true;
  });
});
