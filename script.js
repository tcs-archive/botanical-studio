// 1. TRADUCTIONS (EN / FR / ES) + DÉTECTION AUTOMATIQUE DU NAVIGATEUR
const i18n = {
    en: {
        tagline: "The Color Archive — One mood at a time",
        nav_collections: "Collections",
        nav_harmonies: "Lab",
        nav_generator: "Generator",
        eyebrow: "VISUAL ARCHIVE & COLOR PALETTES",
        hero_title: "Say it with <em>flowers</em> &amp; pigment.",
        hero_desc: "Explore curated palettes inspired by botanical moods, deep shadows, warm earth, and soft petals. Click any code to copy or export your pin-ready card.",
        cta_explore: "Explore palettes",
        cta_generate: "✦ Random palette",
        archive_eyebrow: "CURATED ARCHIVE",
        filter_all: "All",
        filter_botanical: "Botanical & Night",
        filter_earthy: "Earth & Forest",
        filter_floral: "Floral & Blush",
        filter_vibrant: "Sunset & Neon",
        filter_favs: "Favorites",
        search_placeholder: "Search color or #HEX...",
        toolbar_tip: "💡 Tip: click <strong>HEX</strong>, <strong>RGB</strong> or <strong>CMYK</strong> to copy instantly.",
        copy_all: "Copy all HEX",
        download_png: "↓ Download Card (PNG)",
        lab_eyebrow: "LIVE PLAYGROUND",
        lab_title: "Combinations & Contrast Lab",
        mockup_title: "The art of pairing",
        mockup_text: "Pick any swatch for background and text from the active palette to test mood and readability.",
        bg_pick: "BG:",
        txt_pick: "Text:",
        ratios_title: "Recommended Proportions",
        ratios_desc: "Suggested visual weight for balanced design compositions:",
        gen_eyebrow: "COLOR GENERATOR",
        gen_title: "Spontaneous Mood Atelier",
        gen_desc: "Generate a fresh harmonious palette anytime (or press <strong>Space</strong>).",
        gen_opt_botanical: "Mood: Velvet & Nocturne",
        gen_opt_floral: "Mood: Petals & Soft Blush",
        gen_opt_earthy: "Mood: Earth & Wild Sage",
        gen_opt_vibrant: "Mood: Sunset & Neon",
        gen_btn: "✦ Generate palette",
        footer_sub: "Curated colors & visual moods • Collecting colors, one mood at a time © 2026",
        click_copy: "Click to copy",
        copied: "Copied",
        all_copied: "All HEX copied",
        png_downloaded: "Palette PNG downloaded",
        gen_toast: "✦ New palette generated",
        no_favs: "No favorite palettes yet. Click ♡ to save one!"
    },
    fr: {
        tagline: "The Color Archive — One mood at a time",
        nav_collections: "Collections",
        nav_harmonies: "Labo",
        nav_generator: "Générateur",
        eyebrow: "ARCHIVE VISUELLE & NUANCIERS",
        hero_title: "Say it with <em>flowers</em> &amp; pigment.",
        hero_desc: "Explore des palettes inspirées des ambiances botaniques, des ombres profondes, de la terre chaude et des pétales doux. Clique sur un code pour copier ou exporter ta fiche.",
        cta_explore: "Explorer les palettes",
        cta_generate: "✦ Palette aléatoire",
        archive_eyebrow: "ARCHIVE CURATÉE",
        filter_all: "Tout",
        filter_botanical: "Botanique & Nuit",
        filter_earthy: "Terre & Forêt",
        filter_floral: "Floral & Poudré",
        filter_vibrant: "Coucher de soleil & Néon",
        filter_favs: "Favoris",
        search_placeholder: "Chercher couleur ou #HEX...",
        toolbar_tip: "💡 Astuce : clique sur <strong>HEX</strong>, <strong>RGB</strong> ou <strong>CMYK</strong> pour copier instantanément.",
        copy_all: "Copier tous les HEX",
        download_png: "↓ Télécharger la carte (PNG)",
        lab_eyebrow: "LABORATOIRE EN DIRECT",
        lab_title: "Associations & Contraste",
        mockup_title: "L’art de l’association",
        mockup_text: "Choisis une teinte de fond et de texte dans la palette active pour tester l’ambiance et la lisibilité.",
        bg_pick: "Fond :",
        txt_pick: "Texte :",
        ratios_title: "Proportions recommandées",
        ratios_desc: "Répartition suggérée pour équilibrer tes créations visuelles :",
        gen_eyebrow: "GÉNÉRATEUR DE COULEURS",
        gen_title: "Atelier d’inspiration spontanée",
        gen_desc: "Génère une nouvelle palette harmonieuse à tout moment (ou appuie sur <strong>Espace</strong>).",
        gen_opt_botanical: "Ambiance : Velours & Nocturne",
        gen_opt_floral: "Ambiance : Pétales & Rose poudré",
        gen_opt_earthy: "Ambiance : Terre & Sauge",
        gen_opt_vibrant: "Ambiance : Coucher de soleil & Néon",
        gen_btn: "✦ Générer une palette",
        footer_sub: "Curated colors & visual moods • Collecting colors, one mood at a time © 2026",
        click_copy: "Cliquer pour copier",
        copied: "Copié",
        all_copied: "Tous les HEX copiés",
        png_downloaded: "Fiche PNG téléchargée",
        gen_toast: "✦ Nouvelle palette générée",
        no_favs: "Aucune palette favorite pour l’instant. Clique sur ♡ pour en ajouter !"
    },
    es: {
        tagline: "The Color Archive — One mood at a time",
        nav_collections: "Colecciones",
        nav_harmonies: "Lab",
        nav_generator: "Generador",
        eyebrow: "ARCHIVO VISUAL & PALETAS",
        hero_title: "Say it with <em>flowers</em> &amp; pigment.",
        hero_desc: "Explora paletas inspiradas en ambientes botánicos, sombras profundas, tierra cálida y pétalos suaves. Haz clic en cualquier código para copiar o descargar tu tarjeta.",
        cta_explore: "Explorar paletas",
        cta_generate: "✦ Paleta aleatoria",
        archive_eyebrow: "ARCHIVO CURADO",
        filter_all: "Todo",
        filter_botanical: "Botánico & Noche",
        filter_earthy: "Tierra & Bosque",
        filter_floral: "Floral & Rosa",
        filter_vibrant: "Atardecer & Neón",
        filter_favs: "Favoritos",
        search_placeholder: "Buscar color o #HEX...",
        toolbar_tip: "💡 Consejo: haz clic en <strong>HEX</strong>, <strong>RGB</strong> o <strong>CMYK</strong> para copiar al instante.",
        copy_all: "Copiar todos los HEX",
        download_png: "↓ Descargar tarjeta (PNG)",
        lab_eyebrow: "LABORATORIO EN VIVO",
        lab_title: "Combinaciones & Contraste",
        mockup_title: "El arte de combinar",
        mockup_text: "Elige un color de fondo y de texto de la paleta activa para probar el ambiente y la lectura.",
        bg_pick: "Fondo:",
        txt_pick: "Texto:",
        ratios_title: "Proporciones recomendadas",
        ratios_desc: "Peso visual sugerido para composiciones equilibradas:",
        gen_eyebrow: "GENERADOR DE COLOR",
        gen_title: "Taller espontáneo",
        gen_desc: "Genera una paleta armoniosa en cualquier momento (o pulsa <strong>Espacio</strong>).",
        gen_opt_botanical: "Ambiente: Terciopelo & Nocturno",
        gen_opt_floral: "Ambiente: Pétalos & Rubor",
        gen_opt_earthy: "Ambiente: Tierra & Salvia",
        gen_opt_vibrant: "Ambiente: Atardecer & Neón",
        gen_btn: "✦ Generar paleta",
        footer_sub: "Curated colors & visual moods • Collecting colors, one mood at a time © 2026",
        click_copy: "Clic para copiar",
        copied: "Copiado",
        all_copied: "Todos los HEX copiados",
        png_downloaded: "Tarjeta PNG descargada",
        gen_toast: "✦ Nueva paleta generada",
        no_favs: "Aún no tienes favoritos. ¡Pulsa ♡ para guardar uno!"
    }
};

function detectBrowserLang() {
    const lang = (navigator.language || "en").toLowerCase();
    if (lang.startsWith("fr")) return "fr";
    if (lang.startsWith("es")) return "es";
    return "en";
}

let currentLang = localStorage.getItem("bs_lang") || detectBrowserLang();
const isManualLang = Boolean(localStorage.getItem("bs_lang"));

function t(key) {
    return (i18n[currentLang] && i18n[currentLang][key]) || i18n.en[key] || key;
}

function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.getElementById("lang-select").value = currentLang;
    document.getElementById("lang-auto-badge").textContent = isManualLang ? "MAN" : "AUTO";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        el.innerHTML = t(el.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        el.placeholder = t(el.dataset.i18nPlaceholder);
    });
}

// 2. COLLECTIONS INSPIRÉES DE TES CRÉATIONS
const collections = [
    {
        id: "nocturne-01",
        mood: "botanical",
        title: {
            en: "No. 01 — Nocturne Botanique",
            fr: "No. 01 — Nocturne Botanique",
            es: "No. 01 — Nocturne Botanique"
        },
        story: {
            en: "Velvety depth pairing dark plum, orchid violet, and shaded moss.",
            fr: "Une atmosphère veloutée mêlant prune profonde, violet orchidée et mousse d’ombre.",
            es: "Profundidad aterciopelada entre ciruela oscuro, violeta orquídea y musgo."
        },
        colors: [
            { name: "Deep Plum", hex: "#3C1652", note: "Dark velvet base", role: "Dominant", ratio: 45 },
            { name: "Orchid Purple", hex: "#833EA6", note: "Floral accent", role: "Accent", ratio: 25 },
            { name: "Moss Olive", hex: "#3E4128", note: "Organic shade", role: "Balance", ratio: 20 },
            { name: "Dusty Lavender", hex: "#8C7095", note: "Soft highlight", role: "Highlight", ratio: 10 }
        ]
    },
    {
        id: "hibiscus-02",
        mood: "floral",
        title: {
            en: "No. 02 — Terracotta Hibiscus",
            fr: "No. 02 — Terracotta Hibiscus",
            es: "No. 02 — Terracotta Hibiscus"
        },
        story: {
            en: "Warm crimson petals, peony rose, and deep botanical bark.",
            fr: "Pétales carmin chaleureux, rose pivoine et écorce sombre.",
            es: "Pétalos carmesí cálidos, rosa peonía y corteza profunda."
        },
        colors: [
            { name: "Terracotta Hibiscus", hex: "#8E2927", note: "Warm crimson", role: "Dominant", ratio: 45 },
            { name: "Peony Rose", hex: "#D45D79", note: "Vibrant petal", role: "Accent", ratio: 25 },
            { name: "Camellia Petal", hex: "#E899A8", note: "Soft bloom", role: "Balance", ratio: 20 },
            { name: "Dahlia Bark", hex: "#3D1E24", note: "Deep anchor", role: "Highlight", ratio: 10 }
        ]
    },
    {
        id: "dusty-rose-03",
        mood: "floral",
        title: {
            en: "No. 03 — Dusty Rose & Sage",
            fr: "No. 03 — Dusty Rose & Sage",
            es: "No. 03 — Dusty Rose & Sage"
        },
        story: {
            en: "Powdered rose, warm blush, mineral olive, and airy sage.",
            fr: "Rose poudré, blush chaleureux, olive minéral et sauge légère.",
            es: "Rosa empolvado, rubor cálido, oliva mineral y salvia suave."
        },
        colors: [
            { name: "Dusty Rose", hex: "#D67D83", note: "Antique rose", role: "Dominant", ratio: 40 },
            { name: "Nude Blush", hex: "#D6AD96", note: "Warm cream", role: "Accent", ratio: 25 },
            { name: "Charcoal Olive", hex: "#4F4D43", note: "Earthy contrast", role: "Balance", ratio: 20 },
            { name: "Soft Sage", hex: "#ABC3C1", note: "Botanical breeze", role: "Highlight", ratio: 15 }
        ]
    },
    {
        id: "earth-honey-04",
        mood: "earthy",
        title: {
            en: "No. 04 — Olive Black & Honey",
            fr: "No. 04 — Olive Black & Honey",
            es: "No. 04 — Olive Black & Honey"
        },
        story: {
            en: "Sunlit amber, rustic bark, sand beige, and deep olive shadow.",
            fr: "Ambre doré, écorce rustique, sable beige et ombre olive.",
            es: "Ámbar soleado, corteza rústica, arena y sombra oliva."
        },
        colors: [
            { name: "Olive Black", hex: "#43452B", note: "Deep olive shadow", role: "Dominant", ratio: 40 },
            { name: "Rustic Brown", hex: "#8B4210", note: "Warm bark", role: "Accent", ratio: 25 },
            { name: "Sand Beige", hex: "#D4B786", note: "Soft neutral", role: "Balance", ratio: 20 },
            { name: "Burnt Amber", hex: "#BD7A28", note: "Golden glow", role: "Highlight", ratio: 15 }
        ]
    },
    {
        id: "deep-forest-05",
        mood: "earthy",
        title: {
            en: "No. 05 — Deep Sage & Moss",
            fr: "No. 05 — Deep Sage & Moss",
            es: "No. 05 — Deep Sage & Moss"
        },
        story: {
            en: "Quiet woodland tones: deep sage, lichen gold, and earth bark.",
            fr: "Tons de sous-bois paisibles : sauge profonde, lichen doré et écorce.",
            es: "Tonos de bosque tranquilo: salvia oscura, liquen dorado y corteza."
        },
        colors: [
            { name: "Deep Sage", hex: "#5E7156", note: "Forest leaf", role: "Dominant", ratio: 40 },
            { name: "Moss Shadow", hex: "#1E2D25", note: "Shaded moss", role: "Accent", ratio: 25 },
            { name: "Golden Lichen", hex: "#C5C895", note: "Soft light", role: "Balance", ratio: 20 },
            { name: "Earth Bark", hex: "#0D1511", note: "Deepest root", role: "Highlight", ratio: 15 }
        ]
    },
    {
        id: "sunset-berry-06",
        mood: "vibrant",
        title: {
            en: "No. 06 — Sunset & Deep Raspberry",
            fr: "No. 06 — Sunset & Deep Raspberry",
            es: "No. 06 — Sunset & Deep Raspberry"
        },
        story: {
            en: "Juicy raspberry, candy pink, sunset orange, and forest green.",
            fr: "Framboise intense, rose bonbon, orange crépuscule et vert forêt.",
            es: "Frambuesa intensa, rosa dulce, naranja atardecer y verde bosque."
        },
        colors: [
            { name: "Deep Raspberry", hex: "#CB3B55", note: "Rich berry", role: "Dominant", ratio: 40 },
            { name: "Candy Pink", hex: "#E85DA8", note: "Lively pink", role: "Accent", ratio: 25 },
            { name: "Sunset Orange", hex: "#E16C1B", note: "Warm dusk", role: "Balance", ratio: 20 },
            { name: "Forest Green", hex: "#50723D", note: "Verdant contrast", role: "Highlight", ratio: 15 }
        ]
    },
    {
        id: "blush-mauve-07",
        mood: "floral",
        title: {
            en: "No. 07 — Soft Blush & Vintage Mauve",
            fr: "No. 07 — Soft Blush & Vintage Mauve",
            es: "No. 07 — Soft Blush & Vintage Mauve"
        },
        story: {
            en: "Dreamy romantic pastels with vintage mauve and dusty terra.",
            fr: "Pastels doux et romantiques mêlant mauve vintage et terre poudrée.",
            es: "Pasteles soñadores con malva vintage y tierra empolvada."
        },
        colors: [
            { name: "Soft Blush", hex: "#ECC6C6", note: "Airy blush", role: "Dominant", ratio: 40 },
            { name: "Coral Dream", hex: "#F0CCDD", note: "Soft petal", role: "Accent", ratio: 25 },
            { name: "Muted Rose", hex: "#D8A4AC", note: "Muted rose", role: "Balance", ratio: 20 },
            { name: "Vintage Mauve", hex: "#C58E96", note: "Velvet mauve", role: "Highlight", ratio: 15 }
        ]
    },
    {
        id: "night-neon-08",
        mood: "vibrant",
        title: {
            en: "No. 08 — Midnight & Vivid Violet",
            fr: "No. 08 — Midnight & Vivid Violet",
            es: "No. 08 — Midnight & Vivid Violet"
        },
        story: {
            en: "Electric twilight tones: midnight blue, vivid purple, sky, and hot pink.",
            fr: "Tons crépusculaires intenses : bleu minuit, violet vif, ciel et rose.",
            es: "Tonos crepusculares intensos: azul medianoche, violeta vivo y rosa."
        },
        colors: [
            { name: "Midnight Blue", hex: "#28366E", note: "Night sky", role: "Dominant", ratio: 40 },
            { name: "Vivid Purple", hex: "#823CED", note: "Electric violet", role: "Accent", ratio: 25 },
            { name: "Sky Blue", hex: "#72C2FF", note: "Bright glow", role: "Balance", ratio: 20 },
            { name: "Hot Pink", hex: "#F23B77", note: "Bold spark", role: "Highlight", ratio: 15 }
        ]
    }
];

let favorites = JSON.parse(localStorage.getItem("bs_favs") || '["nocturne-01"]');
let currentPalette = collections[0];
let activeMoodFilter = "all";
let labBg = currentPalette.colors[0].hex;
let labTxt = "#F9F4FB";

// 3. CONVERSION COULEUR & CONTRASTE
function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const r = parseInt(clean.substring(0, 2), 16);
    const g = parseInt(clean.substring(2, 4), 16);
    const b = parseInt(clean.substring(4, 6), 16);
    return { r, g, b, text: `${r}, ${g}, ${b}` };
}

function hexToCmyk(hex) {
    const { r, g, b } = hexToRgb(hex);
    const rN = r / 255, gN = g / 255, bN = b / 255;
    const k = 1 - Math.max(rN, gN, bN);
    if (k === 1) return "0, 0, 0, 100";
    const c = Math.round(((1 - rN - k) / (1 - k)) * 100);
    const m = Math.round(((1 - gN - k) / (1 - k)) * 100);
    const y = Math.round(((1 - bN - k) / (1 - k)) * 100);
    return `${c}, ${m}, ${y}, ${Math.round(k * 100)}`;
}

function luminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    return [r, g, b]
        .map((v) => {
            v /= 255;
            return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        })
        .reduce((acc, val, idx) => acc + val * [0.2126, 0.7152, 0.0722][idx], 0);
}

function contrastRatio(hex1, hex2) {
    const l1 = luminance(hex1);
    const l2 = luminance(hex2);
    const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    return ratio.toFixed(1) + ":1";
}

// 4. TOAST & COPIE
let toastTimer;
function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function copyText(text, label) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`✓ ${t("copied")} (${label}): ${text}`);
    });
}

// 5. SÉLECTEUR DE COLLECTIONS & FAVORIS
function updateFavCount() {
    document.getElementById("fav-count").textContent = favorites.length;
    const isFav = favorites.includes(currentPalette.id);
    const btn = document.getElementById("fav-toggle-btn");
    btn.textContent = isFav ? "♥" : "♡";
    btn.classList.toggle("active-fav", isFav);
}

function populateCollectionDropdown() {
    const select = document.getElementById("collection-select");
    let list = collections;

    if (activeMoodFilter === "favorites") {
        list = collections.filter((c) => favorites.includes(c.id));
    } else if (activeMoodFilter !== "all") {
        list = collections.filter((c) => c.mood === activeMoodFilter);
    }

    select.innerHTML = "";
    if (!list.length) {
        const opt = document.createElement("option");
        opt.textContent = t("no_favs");
        select.appendChild(opt);
        return;
    }

    list.forEach((pal) => {
        const opt = document.createElement("option");
        opt.value = pal.id;
        opt.textContent = pal.title[currentLang] || pal.title.en;
        select.appendChild(opt);
    });

    if (!list.some((c) => c.id === currentPalette.id)) {
        renderPalette(list[0]);
    } else {
        select.value = currentPalette.id;
    }
}

// 6. RENDU PALETTE & LABO
function renderPalette(palette) {
    currentPalette = palette;
    labBg = palette.colors[0].hex;
    labTxt = luminance(labBg) < 0.25 ? "#F9F4FB" : "#16111B";

    document.getElementById("palette-title").textContent = palette.title[currentLang] || palette.title.en;
    document.getElementById("palette-mood").textContent = palette.story[currentLang] || palette.story.en;
    document.getElementById("collection-select").value = palette.id;
    updateFavCount();

    const grid = document.getElementById("color-grid");
    grid.innerHTML = "";

    palette.colors.forEach((color) => {
        const rgb = hexToRgb(color.hex).text;
        const cmyk = hexToCmyk(color.hex);

        const card = document.createElement("article");
        card.className = "color-card";
        card.innerHTML = `
            <div class="color-swatch" style="background-color: ${color.hex};" data-copy="${color.hex}" data-label="HEX">
                <span class="swatch-tag">${t("click_copy")}</span>
            </div>
            <div class="card-body">
                <h3 class="color-name">${color.name}</h3>
                <p class="color-note">${color.note}</p>
                <div class="codes-list">
                    <div class="code-row" data-copy="${color.hex}" data-label="HEX">
                        <span class="code-label">HEX</span>
                        <span class="code-value">${color.hex}</span>
                    </div>
                    <div class="code-row" data-copy="rgb(${rgb})" data-label="RGB">
                        <span class="code-label">RGB</span>
                        <span class="code-value">${rgb}</span>
                    </div>
                    <div class="code-row" data-copy="${cmyk}" data-label="CMYK">
                        <span class="code-label">CMYK</span>
                        <span class="code-value">${cmyk}</span>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    document.querySelectorAll("[data-copy]").forEach((el) => {
        el.addEventListener("click", () => copyText(el.dataset.copy, el.dataset.label));
    });

    renderLabAndRatios(palette);
}

function renderLabAndRatios(palette) {
    const mockup = document.getElementById("editorial-mockup");
    const badge = document.getElementById("mockup-badge");
    const contrastEl = document.getElementById("contrast-badge");
    const bgRow = document.getElementById("bg-swatches");
    const txtRow = document.getElementById("txt-swatches");
    const ratioBars = document.getElementById("ratio-bars");

    function applyLabColors() {
        mockup.style.backgroundColor = labBg;
        mockup.style.color = labTxt;
        badge.style.backgroundColor = palette.colors[1]?.hex || palette.colors[0].hex;
        badge.textContent = (palette.title[currentLang] || palette.title.en).toUpperCase();
        contrastEl.textContent = `${contrastRatio(labBg, labTxt)}`;
    }

    applyLabColors();

    const textChoices = [...palette.colors.map((c) => c.hex), "#F9F4FB", "#16111B"];
    bgRow.innerHTML = "";
    txtRow.innerHTML = "";

    palette.colors.forEach((c) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "pick-dot";
        dot.style.backgroundColor = c.hex;
        dot.title = c.name;
        dot.addEventListener("click", () => {
            labBg = c.hex;
            applyLabColors();
        });
        bgRow.appendChild(dot);
    });

    textChoices.forEach((hex) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "pick-dot";
        dot.style.backgroundColor = hex;
        dot.title = hex;
        dot.addEventListener("click", () => {
            labTxt = hex;
            applyLabColors();
        });
        txtRow.appendChild(dot);
    });

    ratioBars.innerHTML = palette.colors
        .map(
            (c) => `
            <div>
                <div class="ratio-meta">
                    <span><strong>${c.name}</strong> • ${c.role}</span>
                    <span>${c.ratio}%</span>
                </div>
                <div class="ratio-track">
                    <div class="ratio-fill" style="width: ${c.ratio}%; background-color: ${c.hex};"></div>
                </div>
            </div>
        `
        )
        .join("");
}

// 7. RECHERCHE INSTANTANÉE
const searchInput = document.getElementById("color-search");
const searchResults = document.getElementById("search-results");

searchInput.addEventListener("input", () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
        searchResults.classList.add("hidden");
        return;
    }
    const matches = [];
    collections.forEach((pal) => {
        pal.colors.forEach((col) => {
            if (col.name.toLowerCase().includes(q) || col.hex.toLowerCase().includes(q)) {
                matches.push({ pal, col });
            }
        });
    });

    searchResults.innerHTML = matches.length
        ? matches
              .slice(0, 8)
              .map(
                  (m, idx) => `
              <div class="search-item" data-idx="${idx}">
                  <span class="search-dot" style="background:${m.col.hex}"></span>
                  <span><strong>${m.col.name}</strong> (${m.col.hex})</span>
              </div>
          `
              )
              .join("")
        : `<div class="search-item">No match</div>`;

    searchResults.classList.remove("hidden");

    searchResults.querySelectorAll(".search-item[data-idx]").forEach((item) => {
        item.addEventListener("click", () => {
            const chosen = matches[Number(item.dataset.idx)];
            renderPalette(chosen.pal);
            copyText(chosen.col.hex, "HEX");
            searchResults.classList.add("hidden");
            searchInput.value = "";
        });
    });
});

document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box")) {
        searchResults.classList.add("hidden");
    }
});

// 8. GÉNÉRATEUR ALÉATOIRE
function hslToHex(h, s, l) {
    l /= 100;
    const a = (s * Math.min(l, 1 - l)) / 100;
    const f = (n) => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, "0").toUpperCase();
    };
    return `#${f(0)}${f(8)}${f(4)}`;
}

const nameSets = [
    ["Velvet Nightshade", "Orchid Mist", "Forest Fern", "Dusty Lilac"],
    ["Crimson Peony", "Blush Nectar", "Wild Sage", "Silk Petal"],
    ["Rustic Amber", "Olive Shadow", "Sand Linen", "Terracotta Clay"],
    ["Midnight Violet", "Berry Glow", "Twilight Sky", "Rose Quartz"]
];

function generateRandomPalette() {
    const mood = document.getElementById("mood-select").value;
    let baseHue = Math.floor(Math.random() * 360);
    let lights = [22, 48, 32, 66];
    let sat = 52;

    if (mood === "botanical") {
        baseHue = 265 + Math.floor(Math.random() * 45);
        lights = [20, 46, 26, 58];
    } else if (mood === "floral") {
        baseHue = 325 + Math.floor(Math.random() * 40);
        lights = [36, 60, 74, 26];
    } else if (mood === "earthy") {
        baseHue = 18 + Math.floor(Math.random() * 36);
        lights = [24, 42, 68, 52];
        sat = 42;
    } else if (mood === "vibrant") {
        baseHue = Math.floor(Math.random() * 360);
        lights = [28, 54, 62, 48];
        sat = 74;
    }

    const names = nameSets[Math.floor(Math.random() * nameSets.length)];
    const hues = [baseHue % 360, (baseHue + 24) % 360, (baseHue + 135) % 360, (baseHue + 12) % 360];

    const generated = {
        id: "custom-" + Date.now(),
        mood,
        title: {
            en: "Spontaneous Study",
            fr: "Étude Spontanée",
            es: "Estudio Espontáneo"
        },
        story: {
            en: "Freshly generated harmony ready for your next pin.",
            fr: "Harmonie générée à la volée pour ta prochaine création.",
            es: "Armonía generada al instante para tu próxima creación."
        },
        colors: [
            { name: names[0], hex: hslToHex(hues[0], sat, lights[0]), note: "Base", role: "Dominant", ratio: 45 },
            { name: names[1], hex: hslToHex(hues[1], sat, lights[1]), note: "Accent", role: "Accent", ratio: 25 },
            { name: names[2], hex: hslToHex(hues[2], Math.max(25, sat - 12), lights[2]), note: "Contrast", role: "Balance", ratio: 20 },
            { name: names[3], hex: hslToHex(hues[3], Math.max(22, sat - 18), lights[3]), note: "Light", role: "Highlight", ratio: 10 }
        ]
    };

    renderPalette(generated);
    showToast(t("gen_toast"));
}

// 9. EXPORT PNG
function downloadPalettePNG() {
    const canvas = document.getElementById("export-canvas");
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#100D13";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#C59BD6";
    ctx.font = "600 22px sans-serif";
    ctx.fillText("TC·S  |  BOTANICAL STUDIO", 80, 92);

    ctx.fillStyle = "#F5EEF8";
    ctx.font = "400 44px Georgia, serif";
    ctx.fillText(currentPalette.title[currentLang] || currentPalette.title.en, 80, 155);

    const startY = 215;
    const cardH = 260;
    const gap = 22;

    currentPalette.colors.forEach((color, idx) => {
        const y = startY + idx * (cardH + gap);
        ctx.fillStyle = color.hex;
        ctx.beginPath();
        ctx.roundRect(80, y, 1040, cardH, 24);
        ctx.fill();

        ctx.fillStyle = "rgba(13, 10, 16, 0.64)";
        ctx.beginPath();
        ctx.roundRect(705, y + 30, 380, cardH - 60, 16);
        ctx.fill();

        ctx.fillStyle = "#FFFFFF";
        ctx.font = "600 28px Georgia, serif";
        ctx.fillText(color.name, 735, y + 84);

        ctx.fillStyle = "#E2D1E9";
        ctx.font = "18px monospace";
        ctx.fillText(`HEX  ${color.hex}`, 735, y + 128);
        ctx.fillText(`RGB  ${hexToRgb(color.hex).text}`, 735, y + 160);
        ctx.fillText(`CMYK ${hexToCmyk(color.hex)}`, 735, y + 192);
    });

    ctx.fillStyle = "#8C7095";
    ctx.font = "20px sans-serif";
    ctx.fillText("The Color Archive • One mood at a time", 80, 1435);

    const link = document.createElement("a");
    link.download = "botanical-studio-palette.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast(`↓ ${t("png_downloaded")}`);
}

// 10. ÉVÉNEMENTS
document.getElementById("lang-select").addEventListener("change", (e) => {
    currentLang = e.target.value;
    localStorage.setItem("bs_lang", currentLang);
    applyTranslations();
    populateCollectionDropdown();
    renderPalette(currentPalette);
});

document.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".pill-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeMoodFilter = btn.dataset.mood;
        populateCollectionDropdown();
    });
});

document.getElementById("collection-select").addEventListener("change", (e) => {
    const found = collections.find((c) => c.id === e.target.value);
    if (found) renderPalette(found);
});

document.getElementById("fav-toggle-btn").addEventListener("click", () => {
    if (!currentPalette.id.startsWith("nocturne") && !collections.some((c) => c.id === currentPalette.id)) {
        return;
    }
    if (favorites.includes(currentPalette.id)) {
        favorites = favorites.filter((id) => id !== currentPalette.id);
    } else {
        favorites.push(currentPalette.id);
    }
    localStorage.setItem("bs_favs", JSON.stringify(favorites));
    updateFavCount();
});

document.getElementById("copy-all-btn").addEventListener("click", () => {
    const all = currentPalette.colors.map((c) => `${c.name}: ${c.hex}`).join(" | ");
    copyText(all, t("all_copied"));
});

document.getElementById("download-png-btn").addEventListener("click", downloadPalettePNG);
document.getElementById("generate-btn").addEventListener("click", generateRandomPalette);
document.getElementById("hero-random-btn").addEventListener("click", () => {
    generateRandomPalette();
    document.getElementById("collections").scrollIntoView({ behavior: "smooth" });
});

document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && !["SELECT", "BUTTON", "INPUT"].includes(document.activeElement.tagName)) {
        e.preventDefault();
        generateRandomPalette();
    }
});

// INIT
applyTranslations();
populateCollectionDropdown();
renderPalette(collections[0]);