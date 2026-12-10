/* =========================================================
   BOTANICAL STUDIO — script.js
   ========================================================= */

/* ---------------------------------------------------------
   1. TES COLLECTIONS
   Pour en ajouter une : copie un bloc { ... } et change
   le titre, la phrase et les couleurs.
   --------------------------------------------------------- */

const collections = [
    {
        short: "Nocturne",
        title: "Nocturne Botanique",
        mood: "Une atmosphère veloutée mêlant prune profonde, orchidée sauvage et mousse d'ombre.",
        colors: [
            { name: "Deep Plum",      hex: "#3C1652", note: "Base sombre & mystérieuse", role: "Dominante",           ratio: 45 },
            { name: "Orchid Purple",  hex: "#833EA6", note: "Accent floral vibrant",     role: "Accent floral",       ratio: 25 },
            { name: "Moss Olive",     hex: "#3E4128", note: "Équilibre végétal",         role: "Contraste organique", ratio: 20 },
            { name: "Dusty Lavender", hex: "#8C7095", note: "Douceur poudrée",           role: "Lumière douce",       ratio: 10 }
        ]
    },
    {
        short: "Hibiscus",
        title: "Terracotta Hibiscus",
        mood: "La chaleur des pétales carmin et de la pivoine sous le soleil de fin d'après-midi.",
        colors: [
            { name: "Terracotta Hibiscus", hex: "#8A1420", note: "Rouge floral profond", role: "Dominante",     ratio: 40 },
            { name: "Peony Rose",          hex: "#DD6B89", note: "Éclat velouté",        role: "Accent floral", ratio: 25 },
            { name: "Camellia Petal",      hex: "#B33555", note: "Rose camélia intense", role: "Soutien",       ratio: 20 },
            { name: "Dahlia Bark",         hex: "#3D1E24", note: "Ancrage boisé",        role: "Contraste",     ratio: 15 }
        ]
    },
    {
        short: "Dusty Rose",
        title: "Dusty Rose & Sage",
        mood: "Une harmonie douce et organique entre rose poudré, sauge et olive charbon.",
        colors: [
            { name: "Dusty Rose",     hex: "#D87685", note: "Rose ancien délicat",  role: "Dominante",           ratio: 35 },
            { name: "Nude Blush",     hex: "#D6AD96", note: "Chaleur naturelle",    role: "Transition douce",    ratio: 25 },
            { name: "Charcoal Olive", hex: "#4F4D43", note: "Profondeur minérale",  role: "Contraste & texte",   ratio: 20 },
            { name: "Soft Sage",      hex: "#ABC3C1", note: "Fraîcheur botanique",  role: "Accent aérien",       ratio: 12 },
            { name: "Golden Mustard", hex: "#F7C955", note: "Éclat de soleil",      role: "Touche vive",         ratio: 8 }
        ]
    }
];

/* ---------------------------------------------------------
   2. ÉTAT DU SITE
   --------------------------------------------------------- */

const studio = { title: "", mood: "", colors: [] };   // palette affichée dans « Collections »
const lab    = { title: "", mood: "", colors: [] };   // palette du laboratoire

let currentCollection = 0;
let currentMood = "botanical";
let labVisible = false;

const $  = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

/* ---------------------------------------------------------
   3. OUTILS COULEUR (conversions, contraste, noms)
   --------------------------------------------------------- */

function hexToRgb(hex) {
    const n = parseInt(hex.replace("#", ""), 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function rgbText(hex) {
    const { r, g, b } = hexToRgb(hex);
    return `${r}, ${g}, ${b}`;
}

function cmykText(hex) {
    const { r, g, b } = hexToRgb(hex);
    const r1 = r / 255, g1 = g / 255, b1 = b / 255;
    const k = 1 - Math.max(r1, g1, b1);
    if (k >= 1) return "0, 0, 0, 100";
    const c = Math.round(((1 - r1 - k) / (1 - k)) * 100);
    const m = Math.round(((1 - g1 - k) / (1 - k)) * 100);
    const y = Math.round(((1 - b1 - k) / (1 - k)) * 100);
    return `${c}, ${m}, ${y}, ${Math.round(k * 100)}`;
}

function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s /= 100; l /= 100;
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    const x = (v) => Math.round(v * 255).toString(16).padStart(2, "0");
    return ("#" + x(f(0)) + x(f(8)) + x(f(4))).toUpperCase();
}

function hexToHsl(hex) {
    const { r, g, b } = hexToRgb(hex);
    const r1 = r / 255, g1 = g / 255, b1 = b / 255;
    const max = Math.max(r1, g1, b1), min = Math.min(r1, g1, b1);
    const l = (max + min) / 2;
    const d = max - min;
    let h = 0, s = 0;
    if (d !== 0) {
        s = d / (1 - Math.abs(2 * l - 1));
        if (max === r1) h = ((g1 - b1) / d) % 6;
        else if (max === g1) h = (b1 - r1) / d + 2;
        else h = (r1 - g1) / d + 4;
        h *= 60;
        if (h < 0) h += 360;
    }
    return { h, s: s * 100, l: l * 100 };
}

function luminance(hex) {
    const { r, g, b } = hexToRgb(hex);
    const f = (v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrast(a, b) {
    const la = luminance(a), lb = luminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/* Texte clair ou foncé selon le fond, pour rester lisible */
function textOn(hex) {
    return contrast(hex, "#FFFFFF") >= contrast(hex, "#140E18") ? "#FFFFFF" : "#140E18";
}

/* ---------------------------------------------------------
   4. COPIE, MESSAGES, TÉLÉCHARGEMENT
   --------------------------------------------------------- */

let toastTimer;
function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

/* Copie avec solution de secours (iPhone, Safari, fichier local…) */
async function copyText(text, message) {
    let ok = false;
    try {
        await navigator.clipboard.writeText(text);
        ok = true;
    } catch (e) {
        try {
            const area = document.createElement("textarea");
            area.value = text;
            area.setAttribute("readonly", "");
            area.style.cssText = "position:fixed;top:0;left:0;opacity:0";
            document.body.appendChild(area);
            area.select();
            area.setSelectionRange(0, text.length);
            ok = document.execCommand("copy");
            area.remove();
        } catch (e2) { ok = false; }
    }
    toast(ok ? message : "Copie impossible — sélectionne le code à la main");
}

function slug(text) {
    return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
        .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "palette";
}

function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/* ---------------------------------------------------------
   5. AFFICHER UNE PALETTE (les bandes de couleurs)
   --------------------------------------------------------- */

function renderBands(container, palette, lockable) {
    container.innerHTML = "";

    palette.colors.forEach((color) => {
        const fg = textOn(color.hex);
        const band = document.createElement("div");
        band.className = "band";
        band.tabIndex = 0;
        band.setAttribute("role", "button");
        band.setAttribute("aria-label", `${color.name}, ${color.hex}. Appuie pour copier le HEX.`);
        band.style.setProperty("--c", color.hex);
        band.style.setProperty("--fg", fg);
        band.style.setProperty("--chip", fg === "#FFFFFF" ? "rgba(255,255,255,0.16)" : "rgba(20,14,24,0.12)");

        const top = document.createElement("div");
        top.className = "band-top";
        const role = document.createElement("span");
        role.className = "role";
        role.textContent = color.ratio ? `${color.role} · ${color.ratio}%` : color.role;
        top.appendChild(role);

        if (lockable) {
            const lock = document.createElement("button");
            lock.type = "button";
            lock.className = "lock" + (color.locked ? " on" : "");
            lock.textContent = color.locked ? "🔒" : "🔓";
            lock.title = color.locked ? "Déverrouiller" : "Verrouiller cette couleur";
            lock.setAttribute("aria-label", lock.title);
            lock.addEventListener("click", (e) => {
                e.stopPropagation();
                color.locked = !color.locked;
                lock.classList.toggle("on", color.locked);
                lock.textContent = color.locked ? "🔒" : "🔓";
                lock.title = color.locked ? "Déverrouiller" : "Verrouiller cette couleur";
                toast(color.locked ? `${color.name} verrouillée` : `${color.name} déverrouillée`);
            });
            lock.addEventListener("keydown", (e) => e.stopPropagation());
            top.appendChild(lock);
        }

        const bottom = document.createElement("div");
        bottom.className = "band-bottom";

        const info = document.createElement("div");
        info.className = "band-info";
        info.innerHTML = `<h3 class="band-name"></h3><p class="band-note"></p>`;
        info.querySelector(".band-name").textContent = color.name;
        info.querySelector(".band-note").textContent = color.note;

        const codes = document.createElement("div");
        codes.className = "codes";
        [
            ["HEX", color.hex, color.hex],
            ["RGB", rgbText(color.hex), `rgb(${rgbText(color.hex)})`],
            ["CMYK", cmykText(color.hex), cmykText(color.hex)]
        ].forEach(([label, shown, copied]) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "code";
            btn.innerHTML = `<span>${label}</span><span></span>`;
            btn.lastChild.textContent = shown;
            btn.setAttribute("aria-label", `Copier ${label} de ${color.name}`);
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                copyText(copied, `${color.name} · ${label} copié`);
            });
            btn.addEventListener("keydown", (e) => e.stopPropagation());
            codes.appendChild(btn);
        });

        bottom.append(info, codes);
        band.append(top, bottom);

        const copyHex = () => copyText(color.hex, `${color.name} · HEX copié`);
        band.addEventListener("click", copyHex);
        band.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                copyHex();
            }
        });

        container.appendChild(band);
    });

    container.classList.remove("pop");
    void container.offsetWidth;
    container.classList.add("pop");
}

/* ---------------------------------------------------------
   6. THÈME VIVANT : le site prend les couleurs de la palette
   --------------------------------------------------------- */

function applyTheme(palette) {
    const hexes = palette.colors.map((c) => c.hex);

    // Fond animé
    const blobs = $$(".aurora i");
    const mid = [hexes[0], hexes[1] || hexes[0], hexes[2] || hexes[0]];
    blobs.forEach((b, i) => (b.style.backgroundColor = mid[i]));

    // Arches du hero
    const arches = $("#arches");
    if (!arches.children.length) {
        const heights = [62, 88, 100, 78, 54];
        for (let i = 0; i < 5; i++) {
            const a = document.createElement("div");
            a.className = "arch";
            a.style.setProperty("--h", heights[i] + "%");
            a.style.setProperty("--d", i * -1.1 + "s");
            arches.appendChild(a);
        }
    }
    [...arches.children].forEach((a, i) => a.style.setProperty("--c", hexes[i % hexes.length]));
}

/* ---------------------------------------------------------
   7. MISE EN SITUATION : rôles choisis automatiquement
   --------------------------------------------------------- */

function updateSituation(palette) {
    const sorted = [...palette.colors].sort((a, b) => luminance(a.hex) - luminance(b.hex));
    const bg = sorted[0];
    const fg = sorted[sorted.length - 1];

    // accent = la couleur la plus saturée parmi les autres
    const rest = sorted.slice(1, -1);
    const bySat = [...rest].sort((a, b) => hexToHsl(b.hex).s - hexToHsl(a.hex).s);
    const ac = bySat[0] || fg;
    const others = rest.filter((c) => c !== ac);
    const s1 = others[0] || ac;
    const s2 = others[1] || fg;

    const vars = {
        "--m-bg": bg.hex, "--m-fg": textOn(bg.hex),
        "--m-ac": ac.hex, "--m-ac-fg": textOn(ac.hex),
        "--m-s1": s1.hex, "--m-s1-fg": textOn(s1.hex),
        "--m-s2": s2.hex, "--m-s2-fg": textOn(s2.hex)
    };
    $$("#poster, #uimock").forEach((el) =>
        Object.entries(vars).forEach(([k, v]) => el.style.setProperty(k, v))
    );
    $("#posterName").textContent = palette.short || palette.title;

    // proportions
    const stack = $("#ratioStack");
    const list = $("#ratioList");
    stack.innerHTML = "";
    list.innerHTML = "";
    const total = palette.colors.reduce((s, c) => s + (c.ratio || 0), 0) || 1;
    palette.colors.forEach((c) => {
        const seg = document.createElement("span");
        seg.style.flexBasis = ((c.ratio || 0) / total) * 100 + "%";
        seg.style.backgroundColor = c.hex;
        seg.title = `${c.name} — ${c.ratio}%`;
        stack.appendChild(seg);

        const li = document.createElement("li");
        li.innerHTML = `<i></i><span><b></b> — <span class="r"></span></span><em></em>`;
        li.querySelector("i").style.backgroundColor = c.hex;
        li.querySelector("b").textContent = c.name;
        li.querySelector(".r").textContent = c.role;
        li.querySelector("em").textContent = (c.ratio || 0) + "%";
        list.appendChild(li);
    });

    // contraste texte / fond
    const ratio = contrast(bg.hex, fg.hex);
    const level = ratio >= 7 ? ["AAA", ""] : ratio >= 4.5 ? ["AA", ""] : ratio >= 3 ? ["Gros texte", "mid"] : ["Faible", "low"];
    $("#contrast").innerHTML =
        `<span>Contraste fond / texte : <b>${ratio.toFixed(1)} : 1</b></span><span class="badge ${level[1]}">${level[0]}</span>`;
}

/* ---------------------------------------------------------
   8. COLLECTIONS
   --------------------------------------------------------- */

function miniSwatches(colors) {
    const m = document.createElement("span");
    m.className = "mini";
    colors.forEach((c) => {
        const s = document.createElement("span");
        s.style.backgroundColor = c.hex;
        m.appendChild(s);
    });
    return m;
}

function renderCollectionList() {
    const box = $("#collectionList");
    box.innerHTML = "";
    collections.forEach((c, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "coll" + (i === currentCollection ? " active" : "");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", i === currentCollection);
        const text = document.createElement("span");
        text.innerHTML = `<small>No. 0${i + 1}</small><b></b>`;
        text.querySelector("b").textContent = c.short;
        btn.append(miniSwatches(c.colors), text);
        btn.addEventListener("click", () => showCollection(i));
        box.appendChild(btn);
    });
}

function showCollection(index) {
    currentCollection = index;
    const c = collections[index];
    studio.title = c.title;
    studio.short = c.short;
    studio.mood = c.mood;
    studio.colors = c.colors.map((x) => ({ ...x }));

    $("#paletteTitle").textContent = c.title;
    $("#paletteStory").textContent = c.mood;
    renderCollectionList();
    renderBands($("#bands"), studio, false);
    applyTheme(studio);
    updateSituation(studio);
}

/* ---------------------------------------------------------
   9. LABORATOIRE : générateur par ambiance
   Chaque ambiance = 5 "emplacements" [teinte, saturation, clarté]
   --------------------------------------------------------- */

const MOODS = {
    botanical: {
        label: "Jardin sombre",
        slots: [
            { role: "Dominante",           hue: [272, 300], sat: [42, 62], light: [14, 24] },
            { role: "Accent floral",       hue: [272, 296], sat: [45, 62], light: [38, 50] },
            { role: "Contraste organique", hue: [72, 100],  sat: [24, 42], light: [20, 30] },
            { role: "Lumière douce",       hue: [270, 300], sat: [18, 32], light: [52, 64] },
            { role: "Voile pâle",          hue: [285, 320], sat: [22, 40], light: [80, 90] }
        ]
    },
    floral: {
        label: "Pétales & lumière",
        slots: [
            { role: "Dominante",           hue: [338, 356], sat: [55, 72], light: [28, 38] },
            { role: "Accent floral",       hue: [340, 360], sat: [55, 72], light: [58, 68] },
            { role: "Douceur",             hue: [350, 372], sat: [42, 62], light: [76, 86] },
            { role: "Contraste végétal",   hue: [110, 150], sat: [18, 34], light: [38, 50] },
            { role: "Touche vive",         hue: [38, 52],   sat: [70, 90], light: [58, 70] }
        ]
    },
    earthy: {
        label: "Terre cuite & sauge",
        slots: [
            { role: "Dominante",           hue: [8, 22],    sat: [52, 70], light: [28, 38] },
            { role: "Accent argile",       hue: [18, 34],   sat: [36, 52], light: [60, 72] },
            { role: "Contraste & texte",   hue: [72, 100],  sat: [14, 28], light: [24, 32] },
            { role: "Fraîcheur",           hue: [150, 190], sat: [16, 30], light: [68, 80] },
            { role: "Touche vive",         hue: [42, 52],   sat: [74, 92], light: [58, 68] }
        ]
    },
    dusk: {
        label: "Crépuscule",
        slots: [
            { role: "Dominante",           hue: [222, 246], sat: [34, 52], light: [14, 22] },
            { role: "Accent",              hue: [252, 276], sat: [38, 56], light: [38, 52] },
            { role: "Soutien",             hue: [328, 352], sat: [38, 56], light: [58, 70] },
            { role: "Lueur",               hue: [16, 32],   sat: [58, 78], light: [66, 78] },
            { role: "Éclat",               hue: [42, 54],   sat: [60, 84], light: [78, 88] }
        ]
    }
};

const RATIOS = [40, 25, 15, 12, 8];

const NAME_FAMILIES = [
    [0, 12,   ["Poppy", "Rosehip", "Cranberry"]],
    [12, 40,  ["Terracotta", "Clay", "Amber"]],
    [40, 65,  ["Mustard", "Honey", "Marigold"]],
    [65, 105, ["Olive", "Moss", "Lichen"]],
    [105, 165, ["Fern", "Sage", "Basil"]],
    [165, 205, ["Eucalyptus", "Jade", "Mint"]],
    [205, 255, ["Iris", "Bluebell", "Hydrangea"]],
    [255, 292, ["Orchid", "Lilac", "Wisteria"]],
    [292, 330, ["Plum", "Mauve", "Magnolia"]],
    [330, 348, ["Peony", "Rose", "Camellia"]],
    [348, 361, ["Poppy", "Rosehip", "Cranberry"]]
];

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

function randHue([a, b]) {
    if (b < a) b += 360;
    return rand(a, b) % 360;
}

function nameColor(hex, used) {
    const { h, s, l } = hexToHsl(hex);
    const family = NAME_FAMILIES.find(([from, to]) => h >= from && h < to) || NAME_FAMILIES[0];
    const adj = l < 28 ? ["Deep", "Midnight", "Velvet", "Smoky"]
              : l > 74 ? ["Soft", "Pale", "Misty", "Milky"]
              : s < 28 ? ["Dusty", "Muted", "Faded", "Quiet"]
              : ["Wild", "Rich", "Bright", "Warm"];
    for (let i = 0; i < 12; i++) {
        const name = `${pick(adj)} ${pick(family[2])}`;
        if (!used.has(name)) { used.add(name); return name; }
    }
    return `${pick(adj)} ${pick(family[2])}`;
}

function makeSlot(slot, used) {
    const hex = hslToHex(randHue(slot.hue), rand(...slot.sat), rand(...slot.light));
    return { name: nameColor(hex, used), hex, note: "Nuance générée", role: slot.role, locked: false };
}

function generate(scroll) {
    const mood = MOODS[currentMood];
    const used = new Set(lab.colors.filter((c) => c.locked).map((c) => c.name));

    const next = mood.slots.map((slot, i) => {
        const old = lab.colors[i];
        const color = old && old.locked ? old : makeSlot(slot, used);
        color.ratio = RATIOS[i];
        color.role = slot.role;
        return color;
    });

    lab.title = `Édition ${mood.label}`;
    lab.short = mood.label;
    lab.colors = next;
    renderBands($("#labBands"), lab, true);
    applyTheme(lab);
    updateSituation(lab);
    if (scroll) $("#lab").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderMoods() {
    const box = $("#moods");
    box.innerHTML = "";
    Object.entries(MOODS).forEach(([key, m]) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "mood" + (key === currentMood ? " active" : "");
        btn.textContent = m.label;
        btn.setAttribute("aria-pressed", key === currentMood);
        btn.addEventListener("click", () => {
            currentMood = key;
            lab.colors = [];            // nouvelle ambiance : on repart de zéro
            renderMoods();
            generate(false);
        });
        box.appendChild(btn);
    });
}

/* ---------------------------------------------------------
   10. EXPORTS : CSS, lien, PNG
   --------------------------------------------------------- */

function paletteOf(target) { return target === "lab" ? lab : studio; }

function cssVariables(palette) {
    const lines = palette.colors.map((c) => `  --${slug(c.name)}: ${c.hex};`);
    return `:root {\n${lines.join("\n")}\n}`;
}

function shareLink(palette) {
    const code = palette.colors.map((c) => c.hex.replace("#", "")).join("-");
    return `${location.origin === "null" ? "" : location.origin}${location.pathname}#p=${code}`;
}

function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}

async function downloadPNG(palette) {
    try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) {}

    const W = 1000, H = 1500;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const serif = '"Cormorant Garamond", Georgia, serif';
    const sans = '"Plus Jakarta Sans", system-ui, sans-serif';
    const spaced = (v) => { if ("letterSpacing" in ctx) ctx.letterSpacing = v; };

    ctx.fillStyle = "#0F0B13";
    ctx.fillRect(0, 0, W, H);

    ctx.textAlign = "center";
    ctx.fillStyle = "#C99BDD";
    ctx.font = `600 20px ${sans}`;
    spaced("8px");
    ctx.fillText("TC·S  |  BOTANICAL STUDIO", W / 2, 100);
    spaced("0px");

    ctx.fillStyle = "#F4ECF7";
    ctx.font = `italic 400 76px ${serif}`;
    ctx.fillText(palette.title, W / 2, 195, W - 120);

    const top = 260, bottom = 1360, gap = 16, margin = 60;
    const n = palette.colors.length;
    const bh = (bottom - top - gap * (n - 1)) / n;

    palette.colors.forEach((c, i) => {
        const y = top + i * (bh + gap);
        roundRect(ctx, margin, y, W - margin * 2, bh, 28);
        ctx.fillStyle = c.hex;
        ctx.fill();

        const fg = textOn(c.hex);
        ctx.fillStyle = fg;
        ctx.textAlign = "left";
        ctx.font = `500 ${n > 4 ? 42 : 48}px ${serif}`;
        ctx.fillText(c.name, margin + 44, y + bh / 2 - 12, 520);

        ctx.globalAlpha = 0.8;
        ctx.font = `400 19px ${sans}`;
        ctx.fillText(c.role + (c.ratio ? ` · ${c.ratio}%` : ""), margin + 44, y + bh / 2 + 24, 520);
        ctx.globalAlpha = 1;

        ctx.textAlign = "left";
        const labelX = W - margin - 44 - 340;
        const valueX = labelX + 105;
        const mid = y + bh / 2;
        [["HEX", c.hex], ["RGB", rgbText(c.hex)], ["CMYK", cmykText(c.hex)]].forEach(([label, value], k) => {
            const yy = mid - 26 + k * 32;
            ctx.globalAlpha = 0.65;
            ctx.font = `600 17px ${sans}`;
            ctx.fillText(label, labelX, yy);
            ctx.globalAlpha = 1;
            ctx.font = `500 22px ui-monospace, Menlo, Consolas, monospace`;
            ctx.fillText(value, valueX, yy);
        });
    });

    ctx.textAlign = "center";
    ctx.fillStyle = "#8C7095";
    ctx.font = `400 20px ${sans}`;
    spaced("5px");
    ctx.fillText("THE COLOR ARCHIVE  ·  @TCSIS_S", W / 2, 1432);
    spaced("0px");

    canvas.toBlob((blob) => {
        if (!blob) { toast("Téléchargement impossible sur ce navigateur"); return; }
        downloadBlob(blob, `botanical-${slug(palette.title)}.png`);
        toast("↓ Image PNG téléchargée");
    }, "image/png");
}

/* ---------------------------------------------------------
   11. FAVORIS (gardés dans le navigateur)
   --------------------------------------------------------- */

const FAV_KEY = "botanical-studio-favs";

function loadFavs() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) { return []; }
}

function saveFavs(list) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); return true; } catch (e) { return false; }
}

function renderFavs() {
    const favs = loadFavs();
    const box = $("#favsBox");
    const list = $("#favList");
    box.hidden = favs.length === 0;
    list.innerHTML = "";

    favs.forEach((fav, i) => {
        const card = document.createElement("div");
        card.className = "fav";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `Ouvrir la palette ${fav.title}`);
        card.append(miniSwatches(fav.colors));
        const label = document.createElement("small");
        label.textContent = fav.title;
        card.appendChild(label);

        const open = () => {
            lab.title = fav.title;
            lab.colors = fav.colors.map((c, k) => ({ ...c, locked: false, ratio: RATIOS[k] || 10 }));
            renderBands($("#labBands"), lab, true);
            applyTheme(lab);
            updateSituation(lab);
            $("#lab").scrollIntoView({ behavior: "smooth", block: "start" });
        };
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => { if (e.key === "Enter") open(); });

        const del = document.createElement("button");
        del.type = "button";
        del.className = "fav-del";
        del.textContent = "×";
        del.setAttribute("aria-label", "Supprimer cette palette");
        del.addEventListener("click", (e) => {
            e.stopPropagation();
            const all = loadFavs();
            all.splice(i, 1);
            saveFavs(all);
            renderFavs();
        });
        card.appendChild(del);
        list.appendChild(card);
    });
}

function saveCurrent() {
    const favs = loadFavs();
    const colors = lab.colors.map((c) => ({ name: c.name, hex: c.hex, note: c.note, role: c.role }));
    const key = colors.map((c) => c.hex).join();
    if (favs.some((f) => f.colors.map((c) => c.hex).join() === key)) {
        toast("Cette palette est déjà sauvegardée");
        return;
    }
    favs.unshift({ title: `${lab.short || "Palette"} ${favs.length + 1}`, colors });
    if (saveFavs(favs.slice(0, 12))) {
        renderFavs();
        toast("♡ Palette sauvegardée dans ce navigateur");
    } else {
        toast("Sauvegarde impossible (navigation privée ?)");
    }
}

/* ---------------------------------------------------------
   12. BOUTONS
   --------------------------------------------------------- */

$$("[data-act]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const palette = paletteOf(btn.dataset.target);
        switch (btn.dataset.act) {
            case "copy":
                copyText(palette.colors.map((c) => `${c.name}: ${c.hex}`).join("\n"), "Tous les HEX copiés");
                break;
            case "css":
                copyText(cssVariables(palette), "Variables CSS copiées");
                break;
            case "link":
                copyText(shareLink(palette), "Lien de la palette copié");
                break;
            case "png":
                downloadPNG(palette);
                break;
            case "save":
                saveCurrent();
                break;
        }
    });
});

$("#generateBtn").addEventListener("click", () => generate(false));
$("#heroRandom").addEventListener("click", () => generate(true));

/* Espace = nouvelle palette, seulement quand le laboratoire est à l'écran
   (le reste du temps, Espace fait défiler la page normalement). */
document.addEventListener("keydown", (e) => {
    if (e.code !== "Space" || !labVisible) return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"].includes(tag)) return;
    if (document.activeElement && document.activeElement.getAttribute("role") === "button") return;
    e.preventDefault();
    generate(false);
});

/* ---------------------------------------------------------
   13. APPARITION AU DÉFILEMENT
   --------------------------------------------------------- */

const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
        }
    });
}, { threshold: 0.08 });
$$(".reveal").forEach((el) => io.observe(el));

new IntersectionObserver((entries) => {
    labVisible = entries[0].isIntersecting;
}, { threshold: 0.35 }).observe($("#lab"));

/* ---------------------------------------------------------
   14. DÉMARRAGE
   --------------------------------------------------------- */

$("#year").textContent = new Date().getFullYear();

showCollection(0);
renderMoods();
generate(false);
renderFavs();

// Palette partagée par lien : site.html#p=3C1652-833EA6-...
(function loadFromLink() {
    const match = location.hash.match(/^#p=([0-9a-fA-F]{6}(?:-[0-9a-fA-F]{6}){1,7})$/);
    if (!match) return;
    const used = new Set();
    lab.title = "Palette partagée";
    lab.short = "Partagée";
    lab.colors = match[1].split("-").map((h, i) => {
        const hex = "#" + h.toUpperCase();
        return { name: nameColor(hex, used), hex, note: "Palette partagée", role: "Couleur " + (i + 1), ratio: RATIOS[i] || 5, locked: false };
    });
    renderBands($("#labBands"), lab, true);
    applyTheme(lab);
    updateSituation(lab);
    setTimeout(() => $("#lab").scrollIntoView({ behavior: "smooth" }), 400);
})();
