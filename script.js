/* =========================================================
   BOTANICAL STUDIO — script.js
   Dépend de data.js (couleurs) et lang.js (textes).
   ========================================================= */

/* ---------------------------------------------------------
   0. RÉGLAGES — modifie ici ton nom / ton compte
   --------------------------------------------------------- */

const CONFIG = {
    brand: "TC·S  |  BOTANICAL STUDIO",   // en-tête des cartes téléchargées
    footer: "THE COLOR ARCHIVE  ·  @tcsis_s", // bas des cartes téléchargées
    maxColors: 8
};

const $  = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/* ---------------------------------------------------------
   1. LANGUES
   --------------------------------------------------------- */

let lang = "en";

function t(key, vars) {
    let s = (LANGS[lang] && LANGS[lang][key]);
    if (s === undefined) s = LANGS.en[key];
    if (s === undefined) s = key;
    if (vars) for (const k in vars) s = s.split("{" + k + "}").join(vars[k]);
    return s;
}

function detectLang() {
    try {
        const saved = localStorage.getItem("bs-lang");
        if (saved && LANGS[saved]) return saved;
    } catch (e) {}
    const list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || "en"];
    for (const l of list) {
        const base = String(l).toLowerCase().split("-")[0];
        if (LANGS[base]) return base;
    }
    return "en";   // langue principale
}

function setLang(code, save) {
    lang = LANGS[code] ? code : "en";
    if (save) { try { localStorage.setItem("bs-lang", lang); } catch (e) {} }
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL_LANGS.includes(lang) ? "rtl" : "ltr";
    $("#langSelect").value = lang;

    $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
    $$("[data-i18n-ph]").forEach((el) => (el.placeholder = t(el.dataset.i18nPh)));
    $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));

    updateThemeButton();
    renderAll();
}

/* ---------------------------------------------------------
   2. THÈME CLAIR / FONCÉ
   --------------------------------------------------------- */

function currentTheme() { return document.documentElement.dataset.theme === "light" ? "light" : "dark"; }

function setTheme(theme, save) {
    document.documentElement.dataset.theme = theme;
    if (save) { try { localStorage.setItem("bs-theme", theme); } catch (e) {} }
    updateThemeButton();
}

function updateThemeButton() {
    const dark = currentTheme() === "dark";
    $("#themeIcon").textContent = dark ? "☀" : "☾";
    const label = t(dark ? "ui.themeToLight" : "ui.themeToDark");
    $("#themeBtn").setAttribute("aria-label", label);
    $("#themeBtn").title = label;
}

/* ---------------------------------------------------------
   3. OUTILS COULEUR
   --------------------------------------------------------- */

function hexToRgb(hex) {
    let h = hex.replace("#", "");
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    const n = parseInt(h, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function rgbToHex(r, g, b) {
    const x = (v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0");
    return ("#" + x(r) + x(g) + x(b)).toUpperCase();
}

const rgbText = (hex) => { const c = hexToRgb(hex); return `${c.r}, ${c.g}, ${c.b}`; };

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
    s = clamp(s, 0, 100) / 100;
    l = clamp(l, 0, 100) / 100;
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return rgbToHex(f(0) * 255, f(8) * 255, f(4) * 255);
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
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrast(a, b) {
    const la = luminance(a), lb = luminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

const textOn = (hex) => (contrast(hex, "#FFFFFF") >= contrast(hex, "#140E18") ? "#FFFFFF" : "#140E18");

function mixHex(a, b, amount) {
    const x = hexToRgb(a), y = hexToRgb(b);
    return rgbToHex(x.r + (y.r - x.r) * amount, x.g + (y.g - x.g) * amount, x.b + (y.b - x.b) * amount);
}

/* Réglages d'une couleur : teinte, intensité, luminosité, sous-ton, contraste */
function tuneHex(hex, tune) {
    const { h, s, l } = hexToHsl(hex);
    let nh = h + (tune.hue || 0);
    let ns = s * (1 + (tune.sat || 0) / 100);
    let nl = l + (tune.light || 0);
    if (tune.contrast) nl = 50 + (nl - 50) * (1 + tune.contrast / 100);
    const base = hslToHex(nh, ns, nl);
    if (!tune.warm) return base;
    const c = hexToRgb(base);                       // sous-ton : chaud = + rouge, - bleu
    const w = tune.warm / 100;
    return rgbToHex(c.r + w * 34, c.g + w * 6, c.b - w * 34);
}

/* Nom le plus proche dans la bibliothèque */
const LIB_RGB = LIBRARY.map((c) => ({ c, rgb: hexToRgb(c.hex) }));

function nearestName(hex, used) {
    const a = hexToRgb(hex);
    let best = null, bd = Infinity;
    for (const { c, rgb: b } of LIB_RGB) {
        if (used && used.has(c.name)) continue;
        const rm = (a.r + b.r) / 2, dr = a.r - b.r, dg = a.g - b.g, db = a.b - b.b;
        const d = (2 + rm / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rm) / 256) * db * db;
        if (d < bd) { bd = d; best = c; }
    }
    if (best && used) used.add(best.name);
    return best ? best.name : hex;
}

const HEX_RE = /^#?([0-9a-f]{6}|[0-9a-f]{3})$/i;
function parseHex(text) {
    const m = String(text).trim().match(HEX_RE);
    if (!m) return null;
    let h = m[1];
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    return "#" + h.toUpperCase();
}

const slug = (s) => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "palette";

/* ---------------------------------------------------------
   4. MESSAGES, COPIE, TÉLÉCHARGEMENT
   --------------------------------------------------------- */

let toastTimer;
function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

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
    toast(ok ? message : t("toast.copyFail"));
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
   5. LES BANDES DE COULEURS (composant commun)
   --------------------------------------------------------- */

function makeBand(palette, i, opts) {
    const band = document.createElement("div");
    band.className = "band";
    band.tabIndex = 0;
    band.setAttribute("role", "button");

    const refs = { codes: [] };

    const top = document.createElement("div");
    top.className = "band-top";
    refs.role = document.createElement("span");
    refs.role.className = "role";
    top.appendChild(refs.role);

    if (opts.lock) {
        refs.lock = document.createElement("button");
        refs.lock.type = "button";
        refs.lock.className = "lock";
        refs.lock.addEventListener("click", (e) => {
            e.stopPropagation();
            const c = palette.colors[i];
            c.locked = !c.locked;
            paintBand(band, palette, i, opts);
            toast(t(c.locked ? "toast.locked" : "toast.unlocked", { name: c.name }));
        });
        refs.lock.addEventListener("keydown", (e) => e.stopPropagation());
        top.appendChild(refs.lock);
    }

    const bottom = document.createElement("div");
    bottom.className = "band-bottom";

    const info = document.createElement("div");
    info.className = "band-info";
    refs.name = document.createElement("h3");
    refs.name.className = "band-name";
    info.appendChild(refs.name);

    const codes = document.createElement("div");
    codes.className = "codes";
    ["HEX", "RGB", "CMYK"].forEach((label, k) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "code";
        btn.innerHTML = `<span>${label}</span><span></span>`;
        refs.codes.push(btn.lastChild);
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const c = palette.colors[i];
            const value = k === 0 ? c.hex : k === 1 ? `rgb(${rgbText(c.hex)})` : cmykText(c.hex);
            copyText(value, t("toast.copied", { name: c.name, fmt: label }));
        });
        btn.addEventListener("keydown", (e) => e.stopPropagation());
        btn._label = label;
        codes.appendChild(btn);
    });

    bottom.append(info, codes);
    band.append(top, bottom);
    band._refs = refs;

    const act = () => {
        if (opts.onSelect) opts.onSelect(i);
        else copyText(palette.colors[i].hex, t("toast.copied", { name: palette.colors[i].name, fmt: "HEX" }));
    };
    band.addEventListener("click", act);
    band.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(); }
    });
    return band;
}

function paintBand(band, palette, i, opts) {
    const color = palette.colors[i];
    if (!color) return;
    const r = band._refs;
    const fg = textOn(color.hex);

    band.style.setProperty("--c", color.hex);
    band.style.setProperty("--fg", fg);
    band.style.setProperty("--chip", fg === "#FFFFFF" ? "rgba(255,255,255,0.17)" : "rgba(20,14,24,0.13)");

    r.name.textContent = color.name;
    r.codes[0].textContent = color.hex;
    r.codes[1].textContent = rgbText(color.hex);
    r.codes[2].textContent = cmykText(color.hex);
    r.codes.forEach((el) => {
        el.parentNode.setAttribute("aria-label", t("code.copy", { fmt: el.parentNode._label, name: color.name }));
    });

    let roleText = "";
    if (color.role) roleText = t("role." + color.role) + (color.ratio ? ` · ${color.ratio}%` : "");
    else if (color.pct) roleText = t("img.percent", { n: color.pct });
    r.role.textContent = roleText;
    r.role.hidden = !roleText;

    band.setAttribute("aria-label", t("band.copy", { name: color.name }));
    band.classList.toggle("selected", !!(opts.selected && opts.selected() === i));

    if (r.lock) {
        r.lock.classList.toggle("on", !!color.locked);
        r.lock.textContent = color.locked ? "🔒" : "🔓";
        const label = t(color.locked ? "band.unlock" : "band.lock");
        r.lock.title = label;
        r.lock.setAttribute("aria-label", label);
    }
}

function renderBands(container, palette, opts = {}) {
    container.classList.toggle("dense", palette.colors.length >= 7);
    const sig = [palette.colors.length, opts.lock ? 1 : 0, lang].join("|");
    if (container._sig !== sig) {
        container._sig = sig;
        container.innerHTML = "";
        palette.colors.forEach((_, i) => container.appendChild(makeBand(palette, i, opts)));
        opts.pop = opts.pop !== false;
    }
    [...container.children].forEach((band, i) => paintBand(band, palette, i, opts));
    if (opts.pop) {
        container.classList.remove("pop");
        void container.offsetWidth;
        container.classList.add("pop");
    }
}

/* ---------------------------------------------------------
   6. THÈME VIVANT : le fond prend les couleurs de la palette
   --------------------------------------------------------- */

function applyTheme(palette) {
    const hexes = palette.colors.map((c) => c.hex);
    if (!hexes.length) return;
    const mid = [hexes[0], hexes[1] || hexes[0], hexes[2] || hexes[0]];
    $$(".aurora i").forEach((b, i) => (b.style.backgroundColor = mid[i]));

    const arches = $("#arches");
    if (!arches.children.length) {
        [62, 88, 100, 78, 54].forEach((h, i) => {
            const a = document.createElement("div");
            a.className = "arch";
            a.style.setProperty("--h", h + "%");
            a.style.setProperty("--d", i * -1.1 + "s");
            arches.appendChild(a);
        });
    }
    [...arches.children].forEach((a, i) => a.style.setProperty("--c", hexes[i % hexes.length]));
}

/* ---------------------------------------------------------
   7. EXPLORER : collections + recherche + mise en situation
   --------------------------------------------------------- */

const explore = { id: "", title: "", short: "", colors: [] };
let exploreIdx = 0;
let collQuery = "";

function collectionMatches(c, q) {
    if (!q) return true;
    const hq = q.replace("#", "");
    return norm(c.name).includes(q)
        || norm(t("coll." + c.id)).includes(q)
        || c.colors.some((col) => norm(col.name).includes(q) || (hq.length >= 2 && col.hex.toLowerCase().includes(hq)));
}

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
    const q = norm(collQuery);
    box.innerHTML = "";
    let shown = 0;
    COLLECTIONS.forEach((c, i) => {
        if (!collectionMatches(c, q)) return;
        shown++;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "coll" + (i === exploreIdx ? " active" : "");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", i === exploreIdx);
        const text = document.createElement("span");
        text.innerHTML = `<small>No. 0${i + 1}</small><b></b>`;
        text.querySelector("b").textContent = c.name;
        btn.append(miniSwatches(c.colors), text);
        btn.addEventListener("click", () => showCollection(i, true));
        box.appendChild(btn);
    });
    const empty = $("#collEmpty");
    empty.hidden = shown > 0;
    if (!shown) empty.textContent = t("explore.none", { q: collQuery });
}

function renderExploreText() {
    const c = COLLECTIONS[exploreIdx];
    $("#paletteTitle").textContent = c.name;
    $("#paletteStory").textContent = t("coll." + c.id);
}

function renderExploreBands(pop) {
    renderBands($("#bands"), explore, { pop });
}

function showCollection(index, pop) {
    exploreIdx = index;
    const c = COLLECTIONS[index];
    explore.id = c.id;
    explore.title = c.name;
    explore.short = c.name;
    explore.colors = c.colors.map((x) => ({ ...x }));
    renderCollectionList();
    renderExploreText();
    renderExploreBands(!!pop);
    updateSituation(explore);
    applyTheme(explore);
}

function updateSituation(palette) {
    const sorted = [...palette.colors].sort((a, b) => luminance(a.hex) - luminance(b.hex));
    const bg = sorted[0];
    const fg = sorted[sorted.length - 1];
    const rest = sorted.slice(1, -1);
    const ac = [...rest].sort((a, b) => hexToHsl(b.hex).s - hexToHsl(a.hex).s)[0] || fg;
    const others = rest.filter((c) => c !== ac);
    const s1 = others[0] || ac;
    const s2 = others[1] || fg;

    const vars = {
        "--m-bg": bg.hex, "--m-fg": textOn(bg.hex),
        "--m-ac": ac.hex, "--m-ac-fg": textOn(ac.hex),
        "--m-s1": s1.hex, "--m-s1-fg": textOn(s1.hex),
        "--m-s2": s2.hex, "--m-s2-fg": textOn(s2.hex)
    };
    $$("#poster, #uimock").forEach((el) => Object.entries(vars).forEach(([k, v]) => el.style.setProperty(k, v)));
    $("#posterName").textContent = palette.short || palette.title;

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
        li.querySelector(".r").textContent = t("role." + c.role);
        li.querySelector("em").textContent = (c.ratio || 0) + "%";
        list.appendChild(li);
    });

    const ratio = contrast(bg.hex, fg.hex);
    const level = ratio >= 7 ? [t("contrast.aaa"), ""] : ratio >= 4.5 ? [t("contrast.aa"), ""]
        : ratio >= 3 ? [t("contrast.large"), "mid"] : [t("contrast.low"), "low"];
    $("#contrast").innerHTML = `<span>${t("contrast.label")} : <b>${ratio.toFixed(1)} : 1</b></span><span class="badge ${level[1]}">${level[0]}</span>`;
}

$("#collSearch").addEventListener("input", (e) => {
    collQuery = e.target.value;
    const q = norm(collQuery);
    // si la collection active ne correspond plus, on affiche la première qui correspond
    if (q && !collectionMatches(COLLECTIONS[exploreIdx], q)) {
        const first = COLLECTIONS.findIndex((c) => collectionMatches(c, q));
        if (first >= 0) { showCollection(first, true); return; }
    }
    renderCollectionList();
});

/* ---------------------------------------------------------
   8. BIBLIOTHÈQUE DE COULEURS (avec recherche)
   --------------------------------------------------------- */

let libQuery = "";
let libFamily = "all";

function renderFamChips() {
    const box = $("#famChips");
    box.innerHTML = "";
    ["all", ...FAMILIES].forEach((f) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip" + (f === libFamily ? " active" : "");
        b.textContent = f === "all" ? t("lib.all") : t("fam." + f);
        b.setAttribute("aria-pressed", f === libFamily);
        b.addEventListener("click", () => { libFamily = f; renderFamChips(); renderLibrary(); });
        box.appendChild(b);
    });
}

function libraryResults() {
    const q = norm(libQuery);
    const hq = q.replace("#", "");
    return LIBRARY.filter((c) => {
        if (libFamily !== "all" && c.family !== libFamily) return false;
        if (!q) return true;
        return norm(c.name).includes(q)
            || norm(t("fam." + c.family)).includes(q)
            || c.family.includes(q)
            || (hq.length >= 2 && c.hex.toLowerCase().includes(hq));
    });
}

function libItem(name, hex, label) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "lib-item";
    b.innerHTML = `<i></i><span><b></b><small></small></span>`;
    b.querySelector("i").style.backgroundColor = hex;
    b.querySelector("b").textContent = label || name;
    b.querySelector("small").textContent = hex;
    b.addEventListener("click", () => builderAdd(name, hex));
    return b;
}

function renderLibrary() {
    const grid = $("#libGrid");
    const results = libraryResults();
    grid.innerHTML = "";

    const custom = parseHex(libQuery);
    if (custom) {
        grid.appendChild(libItem(nearestName(custom), custom, t("lib.custom", { hex: custom })));
    }
    results.forEach((c) => grid.appendChild(libItem(c.name, c.hex)));
    if (!results.length && !custom) {
        const p = document.createElement("p");
        p.className = "lib-empty";
        p.textContent = t("lib.none", { q: libQuery });
        grid.appendChild(p);
    }
    $("#libCount").textContent = t("lib.count", { n: results.length });
}

$("#libSearch").addEventListener("input", (e) => { libQuery = e.target.value; renderLibrary(); });
$("#libSearch").addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    const custom = parseHex(libQuery);
    const results = libraryResults();
    if (custom) builderAdd(nearestName(custom), custom);
    else if (results.length === 1) builderAdd(results[0].name, results[0].hex);
});

/* ---------------------------------------------------------
   9. CRÉATEUR DE PALETTE
   --------------------------------------------------------- */

const build = { title: "My Palette", short: "My Palette", colors: [] };
let sel = -1;                 // couleur sélectionnée
let hist = [];                // historique pour annuler / rétablir
let hpos = -1;
let currentMood = "botanical";

const cloneColors = (list) => list.map((c) => ({ name: c.name, hex: c.hex, locked: false }));
const snapshot = () => JSON.stringify(build.colors.map((c) => ({ name: c.name, hex: c.hex, locked: !!c.locked })));

function pushHistory() {
    const s = snapshot();
    if (hist[hpos] === s) return;
    hist = hist.slice(0, hpos + 1);
    hist.push(s);
    if (hist.length > 60) hist.shift();
    hpos = hist.length - 1;
    updateUndoButtons();
}

function updateUndoButtons() {
    $("#undoBtn").disabled = hpos <= 0;
    $("#redoBtn").disabled = hpos >= hist.length - 1;
}

function restoreHistory(step) {
    const next = hpos + step;
    if (next < 0 || next >= hist.length) return;
    hpos = next;
    build.colors = JSON.parse(hist[hpos]);
    if (sel >= build.colors.length) sel = build.colors.length - 1;
    renderBuild(true);
    updateUndoButtons();
}

function seedBuilder() {
    build.colors = cloneColors(COLLECTIONS[0].colors);
    sel = -1;
}

function renderBuild(pop) {
    renderBands($("#buildBands"), build, {
        lock: true,
        pop: !!pop,
        selected: () => sel,
        onSelect: (i) => selectColor(i)
    });
    renderEditor();
    applyTheme(build);
    updateUndoButtons();
}

function selectColor(i) {
    sel = sel === i ? -1 : i;
    renderBands($("#buildBands"), build, { lock: true, selected: () => sel, onSelect: (k) => selectColor(k) });
    renderEditor();
    if (sel >= 0 && window.innerWidth < 860) {
        $("#editor").scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
}

function builderAdd(name, hex) {
    if (build.colors.length >= CONFIG.maxColors) { toast(t("toast.max", { n: CONFIG.maxColors })); return; }
    build.colors.push({ name, hex: hex.toUpperCase(), locked: false });
    sel = build.colors.length - 1;
    pushHistory();
    renderBuild(false);
    toast(t("toast.added", { name }));
}

/* --- éditeur de la couleur sélectionnée --- */

function editorFill(updateSliders) {
    const c = build.colors[sel];
    if (!c) return;
    const { h, s, l } = hexToHsl(c.hex);
    $("#edSwatch").style.backgroundColor = c.hex;
    $("#edName").textContent = c.name;
    $("#edHex").value = c.hex;
    $("#edPicker").value = c.hex.toLowerCase();
    if (updateSliders) {
        $("#edHue").value = Math.round(h);
        $("#edSat").value = Math.round(s);
        $("#edLight").value = Math.round(l);
    }
    const H = +$("#edHue").value, S = +$("#edSat").value, L = +$("#edLight").value;
    $("#edHueOut").textContent = H + "°";
    $("#edSatOut").textContent = S + "%";
    $("#edLightOut").textContent = L + "%";
    $("#edSat").style.setProperty("--track", `linear-gradient(90deg, ${hslToHex(H, 0, L)}, ${hslToHex(H, 100, L)})`);
    $("#edLight").style.setProperty("--track", `linear-gradient(90deg, #000, ${hslToHex(H, S, 50)}, #fff)`);
}

function renderEditor() {
    const has = sel >= 0 && build.colors[sel];
    $("#editorBody").hidden = !has;
    $("#editorEmpty").hidden = !!has;
    if (has) editorFill(true);
}

function refreshBuildBands() {
    renderBands($("#buildBands"), build, { lock: true, selected: () => sel, onSelect: (k) => selectColor(k) });
    applyTheme(build);
}

function setSelectedHex(hex, fromSliders) {
    const c = build.colors[sel];
    if (!c) return;
    c.hex = hex.toUpperCase();
    c.name = nearestName(c.hex);
    refreshBuildBands();
    editorFill(!fromSliders);
}

["edHue", "edSat", "edLight"].forEach((id) => {
    const el = $("#" + id);
    el.addEventListener("input", () => setSelectedHex(hslToHex(+$("#edHue").value, +$("#edSat").value, +$("#edLight").value), true));
    el.addEventListener("change", pushHistory);
});

$("#edPicker").addEventListener("input", (e) => setSelectedHex(e.target.value, false));
$("#edPicker").addEventListener("change", pushHistory);

function commitHexInput() {
    const c = build.colors[sel];
    if (!c) return;
    const hex = parseHex($("#edHex").value);
    if (hex && hex !== c.hex) { setSelectedHex(hex, false); pushHistory(); }
    else $("#edHex").value = c.hex;
}
$("#edHex").addEventListener("change", commitHexInput);
$("#edHex").addEventListener("keydown", (e) => { if (e.key === "Enter") { commitHexInput(); e.target.blur(); } });

$("#edLeft").addEventListener("click", () => moveSelected(-1));
$("#edRight").addEventListener("click", () => moveSelected(1));

function moveSelected(dir) {
    const j = sel + dir;
    if (sel < 0 || j < 0 || j >= build.colors.length) return;
    [build.colors[sel], build.colors[j]] = [build.colors[j], build.colors[sel]];
    sel = j;
    pushHistory();
    refreshBuildBands();
    editorFill(true);
}

$("#edRemove").addEventListener("click", () => {
    if (sel < 0) return;
    if (build.colors.length <= 2) { toast(t("toast.min")); return; }
    build.colors.splice(sel, 1);
    sel = Math.min(sel, build.colors.length - 1);
    pushHistory();
    renderBuild(false);
});

/* --- ajustements rapides pour toute la palette --- */

const ADJUSTMENTS = {
    lighter: { light: 6 },
    darker:  { light: -6 },
    vivid:   { sat: 18 },
    soft:    { sat: -18 },
    warm:    { warm: 12 },
    cool:    { warm: -12 }
};

$$("[data-adj]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const tune = ADJUSTMENTS[btn.dataset.adj];
        build.colors.forEach((c) => {
            c.hex = tuneHex(c.hex, tune);
            c.name = nearestName(c.hex);
        });
        pushHistory();
        refreshBuildBands();
        if (sel >= 0) editorFill(true);
    });
});

/* --- générateur par ambiance --- */

const rand = (a, b) => a + Math.random() * (b - a);
const randHue = ([a, b]) => { if (b < a) b += 360; return rand(a, b) % 360; };

function renderMoods() {
    const box = $("#moods");
    box.innerHTML = "";
    Object.keys(MOODS).forEach((key) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip" + (key === currentMood ? " active" : "");
        b.textContent = t("mood." + key);
        b.setAttribute("aria-pressed", key === currentMood);
        b.addEventListener("click", () => { currentMood = key; renderMoods(); generate(true); });
        box.appendChild(b);
    });
}

function generate(forceAll) {
    const slots = MOODS[currentMood];
    const used = new Set(build.colors.filter((c) => c.locked && !forceAll).map((c) => c.name));
    build.colors = build.colors.map((c, i) => {
        if (c.locked && !forceAll) return c;
        const slot = slots[i % slots.length];
        const hex = hslToHex(randHue(slot.hue), rand(...slot.sat), rand(...slot.light));
        return { name: nearestName(hex, used), hex, locked: false };
    });
    pushHistory();
    renderBuild(true);
}
$("#generateBtn").addEventListener("click", () => generate(false));

/* --- harmonies --- */

const HARMONIES = ["analogous", "complementary", "triadic", "split", "tetradic", "mono"];

function renderHarmonySelect() {
    const select = $("#harmType");
    const keep = select.value || "analogous";
    select.innerHTML = "";
    HARMONIES.forEach((h) => {
        const o = document.createElement("option");
        o.value = h;
        o.textContent = t("harm." + h);
        select.appendChild(o);
    });
    select.value = keep;
}

function harmonyColors(baseHex, type) {
    const { h, s, l } = hexToHsl(baseHex);
    const S = clamp(s, 32, 90), L = clamp(l, 30, 60);
    const mk = (dh, ss, ll) => hslToHex(h + dh, clamp(ss, 8, 95), clamp(ll, 8, 94));
    const base = baseHex.toUpperCase();
    switch (type) {
        case "complementary": return [mk(0, S * 0.8, L - 22), base, mk(0, S * 0.5, L + 26), mk(180, S * 0.9, L), mk(180, S * 0.55, L + 24)];
        case "triadic":       return [mk(120, S * 0.5, L - 24), base, mk(120, S * 0.9, L), mk(240, S * 0.9, L), mk(0, S * 0.4, L + 28)];
        case "split":         return [mk(180, S * 0.4, L - 24), base, mk(150, S * 0.9, L), mk(210, S * 0.9, L), mk(0, S * 0.45, L + 28)];
        case "tetradic":      return [base, mk(90, S * 0.9, L), mk(180, S * 0.9, L), mk(270, S * 0.9, L), mk(0, S * 0.35, L + 30)];
        case "mono":          return [mk(0, S, 14), mk(0, S, 28), base, mk(0, S * 0.7, 70), mk(0, S * 0.5, 86)];
        default:              return [mk(-60, S * 0.8, L - 12), mk(-30, S * 0.9, L + 4), base, mk(30, S * 0.9, L + 10), mk(60, S * 0.8, L - 4)];
    }
}

$("#harmBuild").addEventListener("click", () => {
    const hexes = harmonyColors($("#harmBase").value, $("#harmType").value);
    const used = new Set();
    build.colors = hexes.map((hex) => ({ name: nearestName(hex, used), hex, locked: false }));
    sel = -1;
    pushHistory();
    renderBuild(true);
});

/* --- barre d'outils du créateur --- */

$("#undoBtn").addEventListener("click", () => restoreHistory(-1));
$("#redoBtn").addEventListener("click", () => restoreHistory(1));
$("#resetBtn").addEventListener("click", () => { seedBuilder(); pushHistory(); renderBuild(true); });
$("#addBtn").addEventListener("click", () => {
    $("#library").scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => $("#libSearch").focus({ preventScroll: true }), 400);
});

/* --- palettes sauvegardées (dans le navigateur) --- */

const FAV_KEY = "botanical-studio-favs";
const loadFavs = () => { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) { return []; } };
const storeFavs = (list) => { try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); return true; } catch (e) { return false; } };

function renderFavs() {
    const favs = loadFavs();
    $("#favsBox").hidden = favs.length === 0;
    const list = $("#favList");
    list.innerHTML = "";
    favs.forEach((fav, i) => {
        const card = document.createElement("div");
        card.className = "fav";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.append(miniSwatches(fav.colors));
        const label = document.createElement("small");
        label.textContent = fav.title;
        card.appendChild(label);
        const open = () => {
            build.colors = cloneColors(fav.colors);
            sel = -1;
            pushHistory();
            renderBuild(true);
            $("#create").scrollIntoView({ behavior: "smooth" });
        };
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => { if (e.key === "Enter") open(); });
        const del = document.createElement("button");
        del.type = "button";
        del.className = "fav-del";
        del.textContent = "×";
        del.title = t("favs.delete");
        del.setAttribute("aria-label", t("favs.delete"));
        del.addEventListener("click", (e) => {
            e.stopPropagation();
            const all = loadFavs();
            all.splice(i, 1);
            storeFavs(all);
            renderFavs();
        });
        card.appendChild(del);
        list.appendChild(card);
    });
}

function saveCurrent() {
    const favs = loadFavs();
    const colors = build.colors.map((c) => ({ name: c.name, hex: c.hex }));
    const key = colors.map((c) => c.hex).join();
    if (favs.some((f) => f.colors.map((c) => c.hex).join() === key)) { toast(t("toast.dupe")); return; }
    favs.unshift({ title: `${build.title} ${favs.length + 1}`, colors });
    if (storeFavs(favs.slice(0, 12))) { renderFavs(); toast(t("toast.saved")); }
    else toast(t("toast.noStore"));
}

/* ---------------------------------------------------------
   10. EXTRAIRE LES COULEURS D'UNE PHOTO
   --------------------------------------------------------- */

const photo = { canvas: null, pixels: null, base: [], loaded: false };
const imagePalette = { title: "Photo Palette", short: "Photo", colors: [] };
const tune = { hue: 0, sat: 0, light: 0, warm: 0, contrast: 0 };

const TUNERS = [
    { key: "hue", min: -180, max: 180, unit: "°" },
    { key: "sat", min: -100, max: 100, unit: "" },
    { key: "light", min: -40, max: 40, unit: "" },
    { key: "warm", min: -100, max: 100, unit: "" },
    { key: "contrast", min: -50, max: 50, unit: "" }
];

function buildTuner() {
    const host = $("#imgTuner");
    host.innerHTML = "";
    TUNERS.forEach((tn) => {
        const wrap = document.createElement("div");
        wrap.className = "slider";
        const id = "tune_" + tn.key;
        wrap.innerHTML = `<label for="${id}"><span></span><output></output></label><input type="range" id="${id}" min="${tn.min}" max="${tn.max}" step="1">`;
        wrap.querySelector("span").textContent = t("tune." + tn.key);
        const input = wrap.querySelector("input");
        const out = wrap.querySelector("output");
        input.value = tune[tn.key];
        const show = () => { const v = +input.value; out.textContent = (v > 0 ? "+" : "") + v + tn.unit; };
        show();
        input.addEventListener("input", () => { tune[tn.key] = +input.value; show(); updateImagePalette(false); });
        input.addEventListener("change", () => updateImagePalette(true));
        host.appendChild(wrap);
    });
}

function rng(seed) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6D2B79F5) >>> 0;
        let t2 = Math.imul(a ^ (a >>> 15), 1 | a);
        t2 = (t2 + Math.imul(t2 ^ (t2 >>> 7), 61 | t2)) ^ t2;
        return ((t2 ^ (t2 >>> 14)) >>> 0) / 4294967296;
    };
}

/* K-means : regroupe les pixels en k couleurs représentatives */
function extractColors(pixels, k) {
    const n = pixels.length;
    if (!n) return [];
    const rnd = rng(20240607);
    const dist = (p, c) => (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2;

    const centers = [pixels[Math.floor(rnd() * n)].slice()];
    const d2 = new Float64Array(n).fill(Infinity);
    while (centers.length < k) {
        const last = centers[centers.length - 1];
        let sum = 0;
        for (let i = 0; i < n; i++) { d2[i] = Math.min(d2[i], dist(pixels[i], last)); sum += d2[i]; }
        let r = rnd() * sum, pick = n - 1;
        for (let i = 0; i < n; i++) { r -= d2[i]; if (r <= 0) { pick = i; break; } }
        centers.push(pixels[pick].slice());
    }

    const assign = new Int32Array(n);
    let counts = new Array(k).fill(0);
    for (let it = 0; it < 14; it++) {
        const sums = Array.from({ length: k }, () => [0, 0, 0]);
        counts = new Array(k).fill(0);
        for (let i = 0; i < n; i++) {
            let best = 0, bd = Infinity;
            for (let c = 0; c < k; c++) { const d = dist(pixels[i], centers[c]); if (d < bd) { bd = d; best = c; } }
            assign[i] = best;
            sums[best][0] += pixels[i][0]; sums[best][1] += pixels[i][1]; sums[best][2] += pixels[i][2];
            counts[best]++;
        }
        for (let c = 0; c < k; c++) {
            if (counts[c]) centers[c] = [sums[c][0] / counts[c], sums[c][1] / counts[c], sums[c][2] / counts[c]];
            else centers[c] = pixels[Math.floor(rnd() * n)].slice();
        }
    }

    let clusters = centers.map((c, i) => ({ rgb: c, count: counts[i] })).filter((c) => c.count > 0);

    // fusionne les couleurs presque identiques
    let merged = true;
    while (merged && clusters.length > 1) {
        merged = false;
        outer: for (let a = 0; a < clusters.length; a++) {
            for (let b = a + 1; b < clusters.length; b++) {
                if (dist(clusters[a].rgb, clusters[b].rgb) < 26 * 26) {
                    const A = clusters[a], B = clusters[b], tot = A.count + B.count;
                    A.rgb = A.rgb.map((v, i) => (v * A.count + B.rgb[i] * B.count) / tot);
                    A.count = tot;
                    clusters.splice(b, 1);
                    merged = true;
                    break outer;
                }
            }
        }
    }

    clusters.sort((a, b) => b.count - a.count);
    const total = clusters.reduce((s, c) => s + c.count, 0);
    const result = clusters.map((c) => ({ hex: rgbToHex(...c.rgb), pct: Math.max(1, Math.round((c.count / total) * 100)) }));
    const diff = 100 - result.reduce((s, c) => s + c.pct, 0);
    if (result.length) result[0].pct += diff;
    return result;
}

function runExtraction() {
    if (!photo.loaded) return;
    const k = +$("#imgCount").value;
    $("#imgCountOut").textContent = k;
    photo.base = extractColors(photo.pixels, k);
    updateImagePalette(true, true);
}

function updateImagePalette(updateNames, pop) {
    const used = new Set();
    imagePalette.colors = photo.base.map((b, i) => {
        const hex = tuneHex(b.hex, tune);
        const old = imagePalette.colors[i];
        const name = (updateNames || !old) ? nearestName(hex, used) : old.name;
        return { name, hex, pct: b.pct };
    });
    renderImageBands(!!pop);
    if (imagePalette.colors.length) applyTheme(imagePalette);
}

function renderImageBands(pop) {
    const box = $("#imgBands");
    if (!imagePalette.colors.length) {
        box.innerHTML = "";
        box._sig = "";
        box.hidden = true;
        return;
    }
    box.hidden = false;
    renderBands(box, imagePalette, { pop });
}

function setPhoto(source) {
    // image affichée (max 1000 px) — aussi utilisée sur la carte "Photo"
    const maxSide = 1000;
    const w0 = source.naturalWidth || source.width, h0 = source.naturalHeight || source.height;
    const scale = Math.min(1, maxSide / Math.max(w0, h0));
    const canvas = $("#imgCanvas");
    canvas.width = Math.max(1, Math.round(w0 * scale));
    canvas.height = Math.max(1, Math.round(h0 * scale));
    canvas.getContext("2d").drawImage(source, 0, 0, canvas.width, canvas.height);

    // petite version pour l'analyse
    const s = Math.min(1, 160 / Math.max(canvas.width, canvas.height));
    const small = document.createElement("canvas");
    small.width = Math.max(1, Math.round(canvas.width * s));
    small.height = Math.max(1, Math.round(canvas.height * s));
    const sctx = small.getContext("2d", { willReadFrequently: true });
    sctx.drawImage(canvas, 0, 0, small.width, small.height);
    const data = sctx.getImageData(0, 0, small.width, small.height).data;
    const pixels = [];
    const stride = Math.max(1, Math.floor((data.length / 4) / 9000));
    for (let i = 0; i < data.length; i += 4 * stride) {
        if (data[i + 3] < 125) continue;
        pixels.push([data[i], data[i + 1], data[i + 2]]);
    }

    photo.canvas = canvas;
    photo.pixels = pixels;
    photo.loaded = true;

    canvas.hidden = false;
    $("#dropEmpty").hidden = true;
    $("#dropzone").classList.add("has-img");
    $("#pickDot").hidden = true;
    $("#chooseBtn").textContent = t("img.change");
    runExtraction();
}

function loadPhotoFile(file) {
    if (!file || !/^image\//.test(file.type || "image/")) { toast(t("img.error")); return; }
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); setPhoto(img); };
    img.onerror = () => { URL.revokeObjectURL(url); toast(t("img.error")); };
    img.src = url;
}

/* Image d'exemple dessinée par le site (pour essayer sans photo) */
function drawSample() {
    const c = document.createElement("canvas");
    c.width = 900; c.height = 600;
    const x = c.getContext("2d");
    const sky = x.createLinearGradient(0, 0, 0, 600);
    sky.addColorStop(0, "#2B1B4D"); sky.addColorStop(0.45, "#833EA6"); sky.addColorStop(0.8, "#E8A5B5"); sky.addColorStop(1, "#F0A56B");
    x.fillStyle = sky; x.fillRect(0, 0, 900, 600);
    x.fillStyle = "rgba(246,235,207,0.9)"; x.beginPath(); x.arc(650, 190, 62, 0, 7); x.fill();
    x.fillStyle = "#1F3A2E"; x.fillRect(0, 470, 900, 130);
    x.fillStyle = "#2F4F2F"; x.beginPath(); x.moveTo(0, 480); x.quadraticCurveTo(250, 400, 520, 470); x.quadraticCurveTo(720, 510, 900, 450); x.lineTo(900, 600); x.lineTo(0, 600); x.fill();
    const r = rng(7);
    const petals = ["#DD6B89", "#F6EBCF", "#F2B632", "#B9A2D6", "#D87685"];
    for (let i = 0; i < 16; i++) {
        const fx = 40 + r() * 820, fy = 380 + r() * 200, size = 14 + r() * 26, col = petals[i % petals.length];
        x.strokeStyle = "#4F7A4A"; x.lineWidth = 3; x.beginPath(); x.moveTo(fx, fy); x.lineTo(fx + (r() - 0.5) * 20, 600); x.stroke();
        for (let p = 0; p < 6; p++) {
            x.save(); x.translate(fx, fy); x.rotate((p * Math.PI) / 3);
            x.fillStyle = col; x.beginPath(); x.ellipse(0, -size * 0.8, size * 0.45, size * 0.85, 0, 0, 7); x.fill(); x.restore();
        }
        x.fillStyle = "#F2B632"; x.beginPath(); x.arc(fx, fy, size * 0.35, 0, 7); x.fill();
    }
    return c;
}

/* clic sur la photo = ajouter la couleur de cet endroit */
function pickFromPhoto(e) {
    if (!photo.loaded) { $("#fileInput").click(); return; }
    const canvas = photo.canvas;
    const rect = canvas.getBoundingClientRect();
    const px = clamp((e.clientX - rect.left) / rect.width, 0, 0.999);
    const py = clamp((e.clientY - rect.top) / rect.height, 0, 0.999);
    const d = canvas.getContext("2d", { willReadFrequently: true })
        .getImageData(Math.floor(px * canvas.width), Math.floor(py * canvas.height), 1, 1).data;
    if (photo.base.length >= CONFIG.maxColors) { toast(t("img.max")); return; }
    photo.base.push({ hex: rgbToHex(d[0], d[1], d[2]), pct: 0 });
    const dot = $("#pickDot");
    dot.hidden = false;
    dot.style.left = px * 100 + "%";
    dot.style.top = py * 100 + "%";
    dot.style.animation = "none"; void dot.offsetWidth; dot.style.animation = "";
    updateImagePalette(true, false);
    toast(t("img.added"));
}

$("#dropzone").addEventListener("click", pickFromPhoto);
$("#chooseBtn").addEventListener("click", () => $("#fileInput").click());
$("#fileInput").addEventListener("change", (e) => { loadPhotoFile(e.target.files[0]); e.target.value = ""; });
$("#sampleBtn").addEventListener("click", () => setPhoto(drawSample()));

["dragenter", "dragover"].forEach((ev) => $("#dropzone").addEventListener(ev, (e) => { e.preventDefault(); $("#dropzone").classList.add("over"); }));
["dragleave", "drop"].forEach((ev) => $("#dropzone").addEventListener(ev, (e) => { e.preventDefault(); $("#dropzone").classList.remove("over"); }));
$("#dropzone").addEventListener("drop", (e) => { if (e.dataTransfer.files.length) loadPhotoFile(e.dataTransfer.files[0]); });

let extractRaf = 0;
$("#imgCount").addEventListener("input", () => {
    $("#imgCountOut").textContent = $("#imgCount").value;
    cancelAnimationFrame(extractRaf);
    extractRaf = requestAnimationFrame(runExtraction);
});

$("#imgReset").addEventListener("click", () => {
    Object.keys(tune).forEach((k) => (tune[k] = 0));
    buildTuner();
    updateImagePalette(true, false);
});

/* ---------------------------------------------------------
   11. EXPORTS (copier, CSS, lien, envoyer au créateur)
   --------------------------------------------------------- */

function getPalette(target) {
    return target === "create" ? build : target === "image" ? imagePalette : explore;
}

function cssVariables(palette) {
    return `:root {\n${palette.colors.map((c) => `  --${slug(c.name)}: ${c.hex};`).join("\n")}\n}`;
}

function shareLink(palette) {
    const code = palette.colors.map((c) => c.hex.replace("#", "")).join("-");
    return location.href.split("#")[0] + "#p=" + code;
}

function sendToBuilder(palette) {
    build.colors = cloneColors(palette.colors).slice(0, CONFIG.maxColors);
    sel = -1;
    pushHistory();
    renderBuild(true);
    $("#create").scrollIntoView({ behavior: "smooth" });
    toast(t("toast.sent"));
}

$$("[data-act]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const target = btn.dataset.target;
        const palette = getPalette(target);
        if (!palette.colors.length) return;
        switch (btn.dataset.act) {
            case "copy": copyText(palette.colors.map((c) => `${c.name}: ${c.hex}`).join("\n"), t("toast.all")); break;
            case "css":  copyText(cssVariables(palette), t("toast.css")); break;
            case "link": copyText(shareLink(palette), t("toast.link")); break;
            case "edit": sendToBuilder(palette); break;
            case "save": saveCurrent(); break;
            case "card": openCard(target); break;
        }
    });
});

/* ---------------------------------------------------------
   12. STUDIO DE CARTES (images PNG à télécharger)
   --------------------------------------------------------- */

const SERIF = '"Cormorant Garamond", Georgia, "Times New Roman", serif';
const SANS = '"Plus Jakarta Sans", system-ui, "Segoe UI", sans-serif';
const MONO = 'ui-monospace, "SF Mono", Menlo, Consolas, monospace';

const FORMATS = { pinterest: [1000, 1500], portrait: [1080, 1350], story: [1080, 1920] };
const STYLES = ["editorial", "arches", "light", "gradient", "photo"];

const card = { palette: null, image: null, style: "editorial", format: "pinterest", token: 0, opener: null };

function spaced(ctx, px) { if ("letterSpacing" in ctx) ctx.letterSpacing = px + "px"; }

function fitFont(ctx, text, maxW, size, minSize, weight, family) {
    let s = size;
    ctx.font = `${weight} ${s}px ${family}`;
    while (s > minSize && ctx.measureText(text).width > maxW) { s -= 2; ctx.font = `${weight} ${s}px ${family}`; }
    return s;
}

function wrapLines(ctx, text, maxW, maxLines) {
    const words = String(text).split(/\s+/);
    const lines = [];
    let line = "";
    words.forEach((w) => {
        const test = line ? line + " " + w : w;
        if (ctx.measureText(test).width <= maxW || !line) line = test;
        else { lines.push(line); line = w; }
    });
    if (line) lines.push(line);
    return lines.slice(0, maxLines);
}

function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}

function glow(ctx, x, y, radius, hex, alpha) {
    const c = hexToRgb(hex);
    const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, `rgba(${c.r},${c.g},${c.b},${alpha})`);
    g.addColorStop(1, `rgba(${c.r},${c.g},${c.b},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
}

function drawCover(ctx, img, x, y, w, h) {
    const iw = img.width, ih = img.height;
    const s = Math.max(w / iw, h / ih);
    const sw = w / s, sh = h / s;
    ctx.drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, x, y, w, h);
}

function ratioBar(ctx, x, y, w, h, colors) {
    const total = colors.reduce((s, c) => s + c.w, 0);
    ctx.save();
    rr(ctx, x, y, w, h, h / 2);
    ctx.clip();
    let cx = x;
    colors.forEach((c) => { const cw = (c.w / total) * w; ctx.fillStyle = c.hex; ctx.fillRect(cx, y, cw + 1, h); cx += cw; });
    ctx.restore();
}

function cardFooter(ctx, W, H, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.textAlign = "center";
    ctx.fillStyle = color;
    ctx.font = `500 ${Math.round(W * 0.019)}px ${SANS}`;
    spaced(ctx, W * 0.005);
    ctx.fillText(CONFIG.footer, W / 2, H - W * 0.05);
    spaced(ctx, 0);
    ctx.restore();
}

function cardHeader(ctx, W, H, d, brandColor, titleColor, brandY, titleY) {
    ctx.textAlign = "center";
    ctx.fillStyle = brandColor;
    ctx.font = `600 ${Math.round(W * 0.019)}px ${SANS}`;
    spaced(ctx, W * 0.007);
    ctx.fillText(CONFIG.brand, W / 2, brandY);
    spaced(ctx, 0);
    ctx.fillStyle = titleColor;
    fitFont(ctx, d.title, W * 0.86, Math.round(W * 0.088), 36, "italic 400", SERIF);
    ctx.fillText(d.title, W / 2, titleY);
}

const darkestOf = (cols) => [...cols].sort((a, b) => luminance(a.hex) - luminance(b.hex))[0];
const lightestOf = (cols) => [...cols].sort((a, b) => luminance(b.hex) - luminance(a.hex))[0];

/* --- Style 1 : Éditorial (sombre, bandes) --- */
function styleEditorial(ctx, W, H, d) {
    const n = d.colors.length;
    ctx.fillStyle = mixHex(darkestOf(d.colors).hex, "#0B0810", 0.8);
    ctx.fillRect(0, 0, W, H);
    glow(ctx, W * 0.95, H * 0.04, W * 0.9, d.colors[1 % n].hex, 0.34);
    glow(ctx, W * 0.02, H * 0.96, W * 0.9, d.colors[2 % n].hex, 0.28);

    cardHeader(ctx, W, H, d, "#C99BDD", "#F4ECF7", H * 0.062, H * 0.125);

    const pad = W * 0.06, gap = 14;
    const top = H * 0.16, bottom = H * 0.875;
    const bh = (bottom - top - gap * (n - 1)) / n;
    const nameSize = clamp(bh * 0.27, 28, 54);
    const codeSize = clamp(bh * 0.125, 15, 24);

    d.colors.forEach((c, i) => {
        const y = top + i * (bh + gap);
        rr(ctx, pad, y, W - pad * 2, bh, 30);
        ctx.fillStyle = c.hex;
        ctx.fill();

        ctx.fillStyle = c.fg;
        ctx.textAlign = "left";
        const x0 = pad + Math.max(34, bh * 0.28);
        const nameMax = W - pad * 2 - Math.max(34, bh * 0.28) * 2 - W * 0.36;
        fitFont(ctx, c.name, nameMax, nameSize, 22, "500", SERIF);
        ctx.fillText(c.name, x0, y + bh / 2 + nameSize * 0.12);
        if (c.sub) {
            ctx.globalAlpha = 0.72;
            ctx.font = `400 ${Math.round(codeSize * 0.95)}px ${SANS}`;
            ctx.fillText(c.sub, x0, y + bh / 2 + nameSize * 0.12 + codeSize * 1.8);
            ctx.globalAlpha = 1;
        }

        const lx = W - pad - Math.max(34, bh * 0.28) - W * 0.31;
        const vx = lx + W * 0.095;
        const lineH = codeSize * 1.65;
        const startY = y + bh / 2 - lineH + codeSize * 0.35;
        [["HEX", c.hex], ["RGB", c.rgb], ["CMYK", c.cmyk]].forEach(([label, value], k) => {
            ctx.globalAlpha = 0.66;
            ctx.font = `600 ${Math.round(codeSize * 0.8)}px ${SANS}`;
            ctx.fillText(label, lx, startY + k * lineH);
            ctx.globalAlpha = 1;
            ctx.font = `500 ${codeSize}px ${MONO}`;
            ctx.fillText(value, vx, startY + k * lineH);
        });
    });

    ratioBar(ctx, pad, bottom + H * 0.018, W - pad * 2, 12, d.colors);
    cardFooter(ctx, W, H, "#B7A7C2", 0.8);
}

/* --- Style 2 : Arches (colonnes arrondies + codes dessous) --- */
function styleArches(ctx, W, H, d) {
    const n = d.colors.length;
    ctx.fillStyle = mixHex(darkestOf(d.colors).hex, "#0B0810", 0.86);
    ctx.fillRect(0, 0, W, H);
    glow(ctx, W * 0.5, H * 0.45, W * 0.95, d.colors[0].hex, 0.22);

    cardHeader(ctx, W, H, d, "#C99BDD", "#F4ECF7", H * 0.062, H * 0.125);

    const pad = W * 0.06, gap = W * 0.016;
    const aw = (W - pad * 2 - gap * (n - 1)) / n;
    const baseY = H * 0.585, maxH = H * 0.385;
    const pattern = [0.78, 1, 0.66, 0.9, 0.72, 0.96, 0.6, 0.85];

    d.colors.forEach((c, i) => {
        const x = pad + i * (aw + gap);
        const hh = maxH * pattern[i % pattern.length];
        const top = baseY - hh;
        ctx.save();
        ctx.shadowColor = c.hex;
        ctx.shadowBlur = 40;
        ctx.shadowOffsetY = 18;
        ctx.beginPath();
        ctx.moveTo(x, baseY);
        ctx.lineTo(x, top + aw / 2);
        ctx.arc(x + aw / 2, top + aw / 2, aw / 2, Math.PI, 0);
        ctx.lineTo(x + aw, baseY);
        ctx.closePath();
        ctx.fillStyle = c.hex;
        ctx.fill();
        ctx.restore();

        // reflet
        const g = ctx.createLinearGradient(x, top, x + aw, top);
        g.addColorStop(0, "rgba(255,255,255,0.2)"); g.addColorStop(0.5, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(x, baseY); ctx.lineTo(x, top + aw / 2); ctx.arc(x + aw / 2, top + aw / 2, aw / 2, Math.PI, 0); ctx.lineTo(x + aw, baseY); ctx.closePath(); ctx.fill();

        // textes sous l'arche
        const cx = x + aw / 2;
        ctx.textAlign = "center";
        ctx.fillStyle = "#F4ECF7";
        const ns = n > 6 ? 26 : n > 4 ? 32 : 38;
        ctx.font = `500 ${ns}px ${SERIF}`;
        const lines = wrapLines(ctx, c.name, aw + gap * 0.6, 2);
        lines.forEach((ln, k) => ctx.fillText(ln, cx, baseY + 62 + k * ns * 1.05));
        let ty = baseY + 62 + 2 * ns * 1.05 + 14;
        const cs = n > 6 ? 17 : n > 4 ? 15 : 18;
        const rows = n > 6 ? [["HEX", c.hex]] : [["HEX", c.hex], ["RGB", c.rgb], ["CMYK", c.cmyk]];
        rows.forEach(([label, value]) => {
            ctx.fillStyle = "#9E8FA8";
            ctx.font = `600 ${cs - 3}px ${SANS}`;
            ctx.fillText(label, cx, ty);
            ctx.fillStyle = "#F4ECF7";
            fitFont(ctx, value, aw + gap * 0.4, cs + 1, 10, "500", MONO);
            ctx.fillText(value, cx, ty + cs * 1.35);
            ty += cs * 3.05;
        });
    });
    cardFooter(ctx, W, H, "#B7A7C2", 0.8);
}

/* --- Style 3 : Pastel (clair, liste élégante) --- */
function styleLight(ctx, W, H, d) {
    const n = d.colors.length;
    const bg = mixHex(lightestOf(d.colors).hex, "#FBF6EF", 0.86);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    glow(ctx, W * 0.1, H * 0.05, W * 0.8, d.colors[0].hex, 0.18);
    glow(ctx, W * 0.95, H * 0.95, W * 0.8, d.colors[1 % n].hex, 0.18);

    const ink = mixHex(darkestOf(d.colors).hex, "#1D1224", 0.6);
    cardHeader(ctx, W, H, d, mixHex(ink, "#FFFFFF", 0.25), ink, H * 0.062, H * 0.125);

    const pad = W * 0.06;
    const top = H * 0.16, bottom = H * 0.89;
    ctx.save();
    ctx.shadowColor = "rgba(60,30,80,0.22)"; ctx.shadowBlur = 50; ctx.shadowOffsetY = 20;
    rr(ctx, pad, top, W - pad * 2, bottom - top, 40);
    ctx.fillStyle = "rgba(255,255,255,0.86)";
    ctx.fill();
    ctx.restore();

    const rowH = (bottom - top - 40) / n;
    const dia = clamp(rowH * 0.66, 56, 150);
    d.colors.forEach((c, i) => {
        const cy = top + 20 + rowH * i + rowH / 2;
        const cx = pad + 36 + dia / 2;
        ctx.save();
        ctx.shadowColor = c.hex; ctx.shadowBlur = 26; ctx.shadowOffsetY = 10;
        ctx.beginPath(); ctx.arc(cx, cy, dia / 2, 0, Math.PI * 2); ctx.fillStyle = c.hex; ctx.fill();
        ctx.restore();

        const tx = cx + dia / 2 + 34;
        const ns = clamp(rowH * 0.24, 28, 50);
        ctx.textAlign = "left";
        ctx.fillStyle = ink;
        fitFont(ctx, c.name, W - pad - tx - 120, ns, 22, "500", SERIF);
        const three = rowH >= 120;
        ctx.fillText(c.name, tx, cy - (three ? ns * 0.55 : 0) + ns * 0.18);
        const cs = clamp(rowH * 0.115, 14, 21);
        ctx.fillStyle = mixHex(ink, "#FFFFFF", 0.35);
        if (three) {
            ctx.font = `500 ${cs}px ${MONO}`;
            ctx.fillText(`HEX ${c.hex}`, tx, cy + ns * 0.35 + cs * 0.5);
            ctx.fillText(`RGB ${c.rgb}   CMYK ${c.cmyk}`, tx, cy + ns * 0.35 + cs * 1.95);
        } else {
            ctx.font = `500 ${cs}px ${MONO}`;
            ctx.fillText(`${c.hex}   RGB ${c.rgb}`, tx, cy + ns * 0.8);
        }
        if (c.sub) {
            ctx.textAlign = "right";
            ctx.fillStyle = c.hex === "#FFFFFF" ? ink : mixHex(c.hex, ink, 0.25);
            ctx.font = `500 ${clamp(rowH * 0.2, 22, 38)}px ${SERIF}`;
            ctx.fillText(c.sub, W - pad - 36, cy + 10);
        }
        if (i < n - 1) {
            ctx.strokeStyle = "rgba(60,30,80,0.1)";
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(pad + 36, cy + rowH / 2); ctx.lineTo(W - pad - 36, cy + rowH / 2); ctx.stroke();
        }
    });
    cardFooter(ctx, W, H, ink, 0.55);
}

/* --- Style 4 : Dégradé (fond dégradé + plaques de verre) --- */
function styleGradient(ctx, W, H, d) {
    const n = d.colors.length;
    const g = ctx.createLinearGradient(0, 0, W, H);
    d.colors.forEach((c, i) => g.addColorStop(n === 1 ? 0 : i / (n - 1), c.hex));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    const v = ctx.createLinearGradient(0, 0, 0, H);
    v.addColorStop(0, "rgba(10,6,14,0.15)"); v.addColorStop(0.5, "rgba(10,6,14,0.3)"); v.addColorStop(1, "rgba(10,6,14,0.55)");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, H);

    cardHeader(ctx, W, H, d, "#FFFFFF", "#FFFFFF", H * 0.062, H * 0.125);

    const pad = W * 0.07, gap = 14;
    const top = H * 0.16, bottom = H * 0.885;
    const ph = (bottom - top - gap * (n - 1)) / n;
    d.colors.forEach((c, i) => {
        const y = top + i * (ph + gap);
        rr(ctx, pad, y, W - pad * 2, ph, 30);
        ctx.fillStyle = "rgba(12,8,16,0.5)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.22)";
        ctx.lineWidth = 2;
        ctx.stroke();

        const dia = clamp(ph * 0.62, 50, 120);
        const cx = pad + 34 + dia / 2, cy = y + ph / 2;
        ctx.beginPath(); ctx.arc(cx, cy, dia / 2, 0, Math.PI * 2); ctx.fillStyle = c.hex; ctx.fill();
        ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 4; ctx.stroke();

        const tx = cx + dia / 2 + 30;
        const ns = clamp(ph * 0.27, 26, 50);
        ctx.textAlign = "left";
        ctx.fillStyle = "#FFFFFF";
        fitFont(ctx, c.name, W - pad - tx - W * 0.3, ns, 22, "500", SERIF);
        ctx.fillText(c.name, tx, cy + ns * 0.2);
        if (c.sub) { ctx.globalAlpha = 0.7; ctx.font = `400 ${clamp(ph * 0.12, 14, 20)}px ${SANS}`; ctx.fillText(c.sub, tx, cy + ns * 0.2 + clamp(ph * 0.2, 24, 34)); ctx.globalAlpha = 1; }

        const cs = clamp(ph * 0.125, 15, 23);
        ctx.textAlign = "right";
        ctx.font = `500 ${cs}px ${MONO}`;
        const rx = W - pad - 34;
        ctx.fillText(c.hex, rx, cy - cs * 0.9);
        ctx.globalAlpha = 0.78;
        ctx.fillText(c.rgb, rx, cy + cs * 0.6);
        ctx.fillText(c.cmyk, rx, cy + cs * 2.1);
        ctx.globalAlpha = 1;
    });
    cardFooter(ctx, W, H, "#FFFFFF", 0.8);
}

/* --- Style 5 : Photo (cadre incliné + nuancier) --- */
function stylePhoto(ctx, W, H, d) {
    const n = d.colors.length;
    const bg = mixHex(lightestOf(d.colors).hex, "#F8F2EA", 0.84);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    glow(ctx, W * 0.1, H * 0.02, W * 0.9, d.colors[0].hex, 0.16);
    glow(ctx, W * 0.98, H * 0.98, W * 0.9, d.colors[1 % n].hex, 0.16);

    const ink = mixHex(darkestOf(d.colors).hex, "#1D1224", 0.6);
    cardHeader(ctx, W, H, d, mixHex(ink, "#FFFFFF", 0.25), ink, H * 0.058, H * 0.115);

    // cadre photo incliné
    const pad = W * 0.09;
    const fx = pad, fy = H * 0.155, fw = W - pad * 2, fh = H * 0.44;
    ctx.save();
    ctx.translate(W / 2, fy + fh / 2);
    ctx.rotate(-0.027);
    ctx.shadowColor = "rgba(40,20,60,0.35)"; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24;
    rr(ctx, -fw / 2, -fh / 2, fw, fh, 14);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.shadowColor = "transparent";
    const m = Math.round(W * 0.03);
    ctx.save();
    rr(ctx, -fw / 2 + m, -fh / 2 + m, fw - m * 2, fh - m * 2 - m * 1.2, 6);
    ctx.clip();
    if (d.image) drawCover(ctx, d.image, -fw / 2 + m, -fh / 2 + m, fw - m * 2, fh - m * 2 - m * 1.2);
    ctx.restore();
    ctx.restore();

    // nuancier
    const sx = W * 0.07, sw = W - sx * 2, gap = 12;
    const cw = (sw - gap * (n - 1)) / n;
    const sy = H * 0.665, sh = H * 0.14;
    d.colors.forEach((c, i) => {
        const x = sx + i * (cw + gap);
        ctx.save();
        ctx.shadowColor = c.hex; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
        rr(ctx, x, sy, cw, sh, Math.min(26, cw / 2));
        ctx.fillStyle = c.hex; ctx.fill();
        ctx.restore();

        const cx = x + cw / 2;
        ctx.textAlign = "center";
        ctx.fillStyle = ink;
        const ns = n > 6 ? 21 : n > 4 ? 25 : 31;
        ctx.font = `500 ${ns}px ${SERIF}`;
        const lines = wrapLines(ctx, c.name, cw + gap, 2);
        lines.forEach((ln, k) => ctx.fillText(ln, cx, sy + sh + 46 + k * ns * 1.05));
        const cs = n > 6 ? 12 : n > 4 ? 14 : 17;
        let ty = sy + sh + 46 + 2 * ns * 1.05 + 10;
        ctx.fillStyle = mixHex(ink, "#FFFFFF", 0.3);
        (n > 6 ? [c.hex] : [c.hex, c.rgb, c.cmyk]).forEach((v) => {
            fitFont(ctx, v, cw + gap * 0.5, n > 6 ? 17 : cs, 9, "500", MONO);
            ctx.fillText(v, cx, ty);
            ty += cs * 1.55;
        });
    });
    cardFooter(ctx, W, H, ink, 0.55);
}

const STYLE_FN = { editorial: styleEditorial, arches: styleArches, light: styleLight, gradient: styleGradient, photo: stylePhoto };

async function ensureFonts() {
    try {
        if (document.fonts && document.fonts.load) {
            await Promise.all([
                document.fonts.load(`italic 400 40px "Cormorant Garamond"`),
                document.fonts.load(`500 40px "Cormorant Garamond"`),
                document.fonts.load(`500 20px "Plus Jakarta Sans"`),
                document.fonts.load(`600 20px "Plus Jakarta Sans"`)
            ]);
        }
    } catch (e) {}
}

function cardData() {
    const name = $("#cardName").value.trim() || card.palette.title;
    return {
        title: name,
        image: card.image,
        colors: card.palette.colors.map((c) => ({
            name: c.name,
            hex: c.hex,
            rgb: rgbText(c.hex),
            cmyk: cmykText(c.hex),
            fg: textOn(c.hex),
            w: c.ratio || c.pct || 1,
            sub: c.ratio ? `${c.ratio}%` : c.pct ? `${c.pct}%` : ""
        }))
    };
}

async function drawCard() {
    const token = ++card.token;
    await ensureFonts();
    if (token !== card.token) return;
    const [W, H] = FORMATS[card.format];
    const canvas = $("#cardCanvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, W, H);
    STYLE_FN[card.style](ctx, W, H, cardData());
}

function renderCardChips() {
    const styles = $("#cardStyles");
    styles.innerHTML = "";
    STYLES.forEach((s) => {
        if (s === "photo" && !card.image) return;
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip" + (s === card.style ? " active" : "");
        b.textContent = t("st." + s);
        b.setAttribute("aria-pressed", s === card.style);
        b.addEventListener("click", () => { card.style = s; renderCardChips(); drawCard(); });
        styles.appendChild(b);
    });
    const formats = $("#cardFormats");
    formats.innerHTML = "";
    Object.keys(FORMATS).forEach((f) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "chip" + (f === card.format ? " active" : "");
        b.textContent = t("fm." + f);
        b.setAttribute("aria-pressed", f === card.format);
        b.addEventListener("click", () => { card.format = f; renderCardChips(); drawCard(); });
        formats.appendChild(b);
    });
}

function openCard(target) {
    const p = getPalette(target);
    card.palette = { title: p.title, colors: p.colors.map((c) => ({ ...c })) };
    card.image = target === "image" && photo.loaded ? photo.canvas : null;
    if (card.image) card.style = "photo";
    else if (card.style === "photo") card.style = "editorial";
    card.opener = document.activeElement;
    $("#cardName").value = p.title;
    renderCardChips();
    $("#cardModal").hidden = false;
    document.body.style.overflow = "hidden";
    $("#cardClose").focus();
    drawCard();
}

function closeCard() {
    $("#cardModal").hidden = true;
    document.body.style.overflow = "";
    if (card.opener && card.opener.focus) card.opener.focus();
}

$("#cardClose").addEventListener("click", closeCard);
$("#cardModal").addEventListener("click", (e) => { if (e.target.id === "cardModal") closeCard(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("#cardModal").hidden) closeCard(); });

let nameRaf = 0;
$("#cardName").addEventListener("input", () => { cancelAnimationFrame(nameRaf); nameRaf = requestAnimationFrame(drawCard); });

$("#cardDownload").addEventListener("click", async () => {
    await drawCard();
    const name = $("#cardName").value.trim() || card.palette.title;
    $("#cardCanvas").toBlob((blob) => {
        if (!blob) { toast(t("card.fail")); return; }
        downloadBlob(blob, `botanical-${slug(name)}-${card.format}.png`);
        toast(t("card.done"));
    }, "image/png");
});

/* ---------------------------------------------------------
   13. NAVIGATION : thème, langue, apparition au défilement
   --------------------------------------------------------- */

$("#themeBtn").addEventListener("click", () => setTheme(currentTheme() === "dark" ? "light" : "dark", true));

(function fillLangSelect() {
    const select = $("#langSelect");
    Object.entries(LANG_NAMES).forEach(([code, name]) => {
        const o = document.createElement("option");
        o.value = code;
        o.textContent = name;
        select.appendChild(o);
    });
    select.addEventListener("change", () => setLang(select.value, true));
})();

const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); io.unobserve(entry.target); }
    });
}, { threshold: 0.06 });
$$(".reveal").forEach((el) => io.observe(el));

/* Espace = nouvelle palette, seulement quand le créateur est visible */
let createVisible = false;
new IntersectionObserver((entries) => { createVisible = entries[0].isIntersecting; }, { threshold: 0.3 }).observe($("#create"));
document.addEventListener("keydown", (e) => {
    if (e.code !== "Space" || !createVisible || !$("#cardModal").hidden) return;
    const a = document.activeElement;
    if (a && (["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A", "SUMMARY"].includes(a.tagName) || a.getAttribute("role") === "button")) return;
    e.preventDefault();
    generate(false);
});

/* ---------------------------------------------------------
   14. TOUT RÉAFFICHER (changement de langue) + DÉMARRAGE
   --------------------------------------------------------- */

function renderAll() {
    renderCollectionList();
    renderExploreText();
    renderExploreBands(false);
    updateSituation(explore);
    renderMoods();
    renderHarmonySelect();
    renderFamChips();
    renderLibrary();
    renderBuild(false);
    renderFavs();
    buildTuner();
    $("#imgCountOut").textContent = $("#imgCount").value;
    $("#chooseBtn").textContent = t(photo.loaded ? "img.change" : "img.choose");
    renderImageBands(false);
    if (!$("#cardModal").hidden) renderCardChips();
}

function init() {
    try { const th = localStorage.getItem("bs-theme"); if (th === "light" || th === "dark") document.documentElement.dataset.theme = th; } catch (e) {}
    $("#year").textContent = new Date().getFullYear();

    showCollection(0, false);
    seedBuilder();
    pushHistory();
    setLang(detectLang(), false);

    // palette partagée par lien : ...#p=3C1652-833EA6-3E4128
    const m = location.hash.match(/^#p=([0-9a-fA-F]{6}(?:-[0-9a-fA-F]{6}){1,7})$/);
    if (m) {
        const used = new Set();
        build.colors = m[1].split("-").map((h) => { const hex = "#" + h.toUpperCase(); return { name: nearestName(hex, used), hex, locked: false }; });
        pushHistory();
        renderBuild(true);
        setTimeout(() => $("#create").scrollIntoView({ behavior: "smooth" }), 400);
    }
}

init();
