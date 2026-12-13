/* =========================================================
   BOTANICAL STUDIO — data.js
   Les données du site : collections, bibliothèque de couleurs,
   ambiances du générateur.
   Pour ajouter une couleur ou une collection, copie une ligne
   et change le nom / le code HEX.
   ========================================================= */

/* ---------- Collections ----------
   role = la clé du rôle (traduite automatiquement)
   ratio = pourcentage conseillé dans un design        */

const COLLECTIONS = [
    {
        id: "nocturne", name: "Nocturne",
        colors: [
            { name: "Deep Plum",      hex: "#3C1652", role: "dominant", ratio: 45 },
            { name: "Orchid Purple",  hex: "#833EA6", role: "accent",   ratio: 25 },
            { name: "Moss Olive",     hex: "#3E4128", role: "contrast", ratio: 20 },
            { name: "Dusty Lavender", hex: "#8C7095", role: "soft",     ratio: 10 }
        ]
    },
    {
        id: "hibiscus", name: "Hibiscus",
        colors: [
            { name: "Terracotta Hibiscus", hex: "#8A1420", role: "dominant", ratio: 40 },
            { name: "Peony Rose",          hex: "#DD6B89", role: "accent",   ratio: 25 },
            { name: "Camellia Petal",      hex: "#B33555", role: "support",  ratio: 20 },
            { name: "Dahlia Bark",         hex: "#3D1E24", role: "contrast", ratio: 15 }
        ]
    },
    {
        id: "dustyrose", name: "Dusty Rose",
        colors: [
            { name: "Dusty Rose",     hex: "#D87685", role: "dominant", ratio: 35 },
            { name: "Nude Blush",     hex: "#D6AD96", role: "support",  ratio: 25 },
            { name: "Charcoal Olive", hex: "#4F4D43", role: "contrast", ratio: 20 },
            { name: "Soft Sage",      hex: "#ABC3C1", role: "soft",     ratio: 12 },
            { name: "Golden Mustard", hex: "#F7C955", role: "vivid",    ratio: 8 }
        ]
    },
    {
        id: "meadow", name: "Golden Meadow",
        colors: [
            { name: "Sunflower",     hex: "#F2B632", role: "vivid",    ratio: 25 },
            { name: "Meadow Fern",   hex: "#5E8C3A", role: "dominant", ratio: 35 },
            { name: "Deep Fern",     hex: "#2F4F2F", role: "contrast", ratio: 20 },
            { name: "Cream Petal",   hex: "#F6EBCF", role: "soft",     ratio: 12 },
            { name: "Terracotta",    hex: "#C06A45", role: "accent",   ratio: 8 }
        ]
    },
    {
        id: "ocean", name: "Ocean Mist",
        colors: [
            { name: "Midnight Tide", hex: "#14213D", role: "dominant", ratio: 40 },
            { name: "Bluebell",      hex: "#4F6FB5", role: "accent",   ratio: 25 },
            { name: "Sea Glass",     hex: "#8FC1C0", role: "support",  ratio: 18 },
            { name: "Pearl Foam",    hex: "#E6EEF0", role: "soft",     ratio: 10 },
            { name: "Apricot",       hex: "#F0A56B", role: "vivid",    ratio: 7 }
        ]
    },
    {
        id: "lilacdawn", name: "Lilac Dawn",
        colors: [
            { name: "Plum Ink",     hex: "#4A2A5C", role: "contrast", ratio: 20 },
            { name: "Wisteria",     hex: "#B9A2D6", role: "dominant", ratio: 35 },
            { name: "Soft Lilac",   hex: "#D9C9EA", role: "soft",     ratio: 20 },
            { name: "Rosewater",    hex: "#E8A5B5", role: "accent",   ratio: 15 },
            { name: "Peach Blush",  hex: "#F4C7B8", role: "support",  ratio: 10 }
        ]
    },
    {
        id: "forest", name: "Forest Moss",
        colors: [
            { name: "Pine Shadow", hex: "#1F3A2E", role: "dominant", ratio: 40 },
            { name: "Fern Leaf",   hex: "#4F7A4A", role: "accent",   ratio: 25 },
            { name: "Lichen",      hex: "#A8B58A", role: "support",  ratio: 15 },
            { name: "Birch Bark",  hex: "#D9D2BE", role: "soft",     ratio: 12 },
            { name: "Rust Berry",  hex: "#9C4A3C", role: "vivid",    ratio: 8 }
        ]
    },
    {
        id: "tuscan", name: "Tuscan Sunset",
        colors: [
            { name: "Fig Purple",    hex: "#5A2D4F", role: "contrast", ratio: 25 },
            { name: "Burnt Sienna",  hex: "#A8442A", role: "dominant", ratio: 30 },
            { name: "Apricot",       hex: "#F0A56B", role: "accent",   ratio: 20 },
            { name: "Saffron",       hex: "#F2C14E", role: "vivid",    ratio: 15 },
            { name: "Moonstone",     hex: "#C9C6D1", role: "soft",     ratio: 10 }
        ]
    }
];

/* ---------- Bibliothèque de couleurs ----------
   [nom, hex, famille]                                  */

const LIBRARY = [
    // purple
    ["Deep Plum", "#3C1652", "purple"], ["Aubergine", "#2E1038", "purple"], ["Violet Night", "#2B1B4D", "purple"],
    ["Plum Ink", "#4A2A5C", "purple"], ["Fig Purple", "#5A2D4F", "purple"], ["Mulberry", "#6D2556", "purple"],
    ["Grape", "#5B2A86", "purple"], ["Iris", "#5A52B0", "purple"], ["Orchid Purple", "#833EA6", "purple"],
    ["Dusty Lavender", "#8C7095", "purple"], ["Amethyst", "#9B5DC4", "purple"], ["Heliotrope", "#C58FE0", "purple"],
    ["Wisteria", "#B9A2D6", "purple"], ["Soft Lilac", "#D9C9EA", "purple"], ["Moonstone", "#C9C6D1", "purple"],
    // pink
    ["Fuchsia Bloom", "#C2328B", "pink"], ["Hot Cosmos", "#E0457B", "pink"], ["Camellia Petal", "#B33555", "pink"],
    ["Peony Rose", "#DD6B89", "pink"], ["Dusty Rose", "#D87685", "pink"], ["Mauve Mist", "#B88A9E", "pink"],
    ["Rosewater", "#E8A5B5", "pink"], ["Blush Petal", "#F2C9D0", "pink"], ["Magnolia", "#F7E1E6", "pink"],
    // red
    ["Garnet", "#6E1423", "red"], ["Terracotta Hibiscus", "#8A1420", "red"], ["Cranberry", "#9B1B30", "red"],
    ["Dahlia Bark", "#3D1E24", "red"], ["Rust Berry", "#9C4A3C", "red"], ["Rosehip", "#B8433F", "red"],
    ["Burnt Sienna", "#A8442A", "red"], ["Poppy Red", "#D6342C", "red"],
    // orange
    ["Cinnamon Bark", "#8B4A2B", "orange"], ["Clay", "#B5654A", "orange"], ["Terracotta", "#C06A45", "orange"],
    ["Tangerine", "#F28C28", "orange"], ["Amber", "#E39A2D", "orange"], ["Apricot", "#F0A56B", "orange"],
    ["Nude Blush", "#D6AD96", "orange"], ["Peach Blush", "#F4C7B8", "orange"],
    // yellow
    ["Golden Mustard", "#F7C955", "yellow"], ["Sunflower", "#F2B632", "yellow"], ["Saffron", "#F2C14E", "yellow"],
    ["Wheat", "#E9C46A", "yellow"], ["Buttercup", "#F9E076", "yellow"], ["Lemon Zest", "#F4E285", "yellow"],
    ["Cream Petal", "#F6EBCF", "yellow"], ["Ivory Bloom", "#FBF3DD", "yellow"],
    // green
    ["Pine Shadow", "#1F3A2E", "green"], ["Deep Fern", "#2F4F2F", "green"], ["Moss Olive", "#3E4128", "green"],
    ["Olive Branch", "#7C7A3A", "green"], ["Fern Leaf", "#4F7A4A", "green"], ["Meadow Fern", "#5E8C3A", "green"],
    ["Basil Leaf", "#7A9A58", "green"], ["Lichen", "#A8B58A", "green"], ["Jade", "#3E8F72", "green"],
    ["Eucalyptus", "#7FA999", "green"], ["Soft Sage", "#ABC3C1", "green"], ["Mint Dew", "#BFE0CF", "green"],
    // blue
    ["Midnight Tide", "#14213D", "blue"], ["Ink Blue", "#1D2A5B", "blue"], ["Deep Teal", "#1F5F66", "blue"],
    ["Delphinium", "#3A4CA8", "blue"], ["Bluebell", "#4F6FB5", "blue"], ["Lagoon", "#2E9CA6", "blue"],
    ["Hydrangea", "#7E9CD6", "blue"], ["Sea Glass", "#8FC1C0", "blue"], ["Sky Petal", "#A8D0E6", "blue"],
    ["Pearl Foam", "#E6EEF0", "blue"],
    // neutral
    ["Ink Black", "#14101A", "neutral"], ["Soft Charcoal", "#2B2830", "neutral"], ["Espresso", "#3B2A24", "brown"],
    ["Charcoal Olive", "#4F4D43", "neutral"], ["Walnut", "#5C4033", "brown"], ["Mocha", "#8A6A58", "brown"],
    ["Stone Gray", "#8E8A86", "neutral"], ["Warm Sand", "#D8C3A5", "neutral"], ["Birch Bark", "#D9D2BE", "neutral"],
    ["Linen", "#EFE6DA", "neutral"], ["Bone", "#F5F0E8", "neutral"],
    // + purple (nouvelles couleurs)
    ["Lavender Field", "#A894C9", "purple"], ["Lilac Whisper", "#E3D8F0", "purple"], ["Periwinkle", "#8E92D6", "purple"],
    ["Violet Velvet", "#4B2C6B", "purple"], ["Royal Amethyst", "#6B3FA0", "purple"], ["Thistle", "#C9B3D1", "purple"],
    ["Pale Orchid", "#E6D3E8", "purple"], ["Plum Wine", "#5B1F43", "purple"], ["Ultraviolet", "#4A3A8C", "purple"],
    ["Lavender Gray", "#A9A1B5", "purple"], ["Twilight Violet", "#5D4A7E", "purple"], ["Sweet Pea", "#9F7FBF", "purple"],
    ["Crocus", "#7F5FB5", "purple"], ["Violet Mist", "#CFC4E0", "purple"], ["Grape Soda", "#7A3E9D", "purple"],
    ["Purple Haze", "#7D6B9E", "purple"], ["Mulled Wine", "#4E2A3F", "purple"], ["Lavender Ash", "#8E8498", "purple"],
    ["Heather", "#A08DB0", "purple"], ["Plum Dust", "#7B5C80", "purple"],
    // + pink (nouvelles couleurs)
    ["Cherry Blossom", "#F7C8D8", "pink"], ["Bubblegum", "#F59BBB", "pink"], ["Flamingo", "#F28DA6", "pink"],
    ["Raspberry Sorbet", "#D6336C", "pink"], ["Watermelon", "#EF6F8A", "pink"], ["Candy Floss", "#F9B8D2", "pink"],
    ["Begonia", "#E8607F", "pink"], ["Rose Madder", "#B0405F", "pink"], ["Dusty Pink", "#CDA0A8", "pink"],
    ["Peony Pink", "#E4739C", "pink"], ["Orchid Pink", "#E8B4CB", "pink"], ["Berry Smoothie", "#A64B6B", "pink"],
    ["Wine Rose", "#8C2F52", "pink"], ["Magenta Ink", "#9C1F6A", "pink"], ["Strawberry Milk", "#F6B1BD", "pink"],
    ["Azalea", "#D9608A", "pink"], ["Pomegranate Pink", "#C74B6B", "pink"], ["Cerise", "#DE3163", "pink"],
    // + red (nouvelles couleurs)
    ["Crimson", "#B3122C", "red"], ["Scarlet", "#E02A2A", "red"], ["Cherry", "#C21E3A", "red"],
    ["Brick", "#9E3B33", "red"], ["Mahogany", "#5E2420", "red"], ["Oxblood", "#4A0F17", "red"],
    ["Ruby", "#9F1239", "red"], ["Coral Red", "#EF5B4B", "red"], ["Tomato", "#E5483A", "red"],
    ["Paprika", "#B83A2A", "red"], ["Chili", "#C22F22", "red"], ["Wine Dregs", "#5A1A28", "red"],
    ["Carmine", "#8F1D2C", "red"], ["Red Clay", "#A35244", "red"], ["Ember", "#C8412B", "red"],
    ["Cayenne", "#A02C1F", "red"], ["Lipstick", "#BD2A4A", "red"], ["Strawberry", "#D93F4F", "red"],
    // + orange (nouvelles couleurs)
    ["Pumpkin", "#E27A2B", "orange"], ["Marigold", "#F2A233", "orange"], ["Copper", "#B26A3A", "orange"],
    ["Burnt Orange", "#CC5500", "orange"], ["Papaya", "#F7A072", "orange"], ["Salmon", "#F08A6C", "orange"],
    ["Sunset", "#F2884B", "orange"], ["Cantaloupe", "#F7B27B", "orange"], ["Coral", "#F4845F", "orange"],
    ["Rust", "#A5522D", "orange"], ["Caramel", "#B9773E", "orange"], ["Butterscotch", "#D99A4E", "orange"],
    ["Ginger", "#C47F3B", "orange"], ["Creamsicle", "#F8C19A", "orange"], ["Peach Fuzz", "#F9D2B2", "orange"],
    ["Mango", "#F5A93B", "orange"], ["Persimmon", "#D9631E", "orange"], ["Honey Amber", "#D8913A", "orange"],
    ["Apricot Nectar", "#F3B88A", "orange"],
    // + yellow (nouvelles couleurs)
    ["Daffodil", "#F9D648", "yellow"], ["Custard", "#F5E3A0", "yellow"], ["Honeycomb", "#E6B64A", "yellow"],
    ["Straw", "#E2CC84", "yellow"], ["Banana Cream", "#F8EAAA", "yellow"], ["Goldenrod", "#D9A441", "yellow"],
    ["Maize", "#F2D16B", "yellow"], ["Citron", "#D8D45A", "yellow"], ["Chartreuse", "#C9D641", "yellow"],
    ["Pollen", "#EFD25B", "yellow"], ["Mustard Seed", "#C9A227", "yellow"], ["Ochre", "#BE8F2C", "yellow"],
    ["Sunbeam", "#FBD95B", "yellow"], ["Gold Leaf", "#D4AF37", "yellow"], ["Antique Gold", "#B8963F", "yellow"],
    ["Olive Gold", "#A89A3E", "yellow"],
    // + green (nouvelles couleurs)
    ["Forest", "#1E4D2B", "green"], ["Emerald Isle", "#1F8A5B", "green"], ["Sage Leaf", "#8FA68A", "green"],
    ["Pistachio", "#B8D8A0", "green"], ["Spring Bud", "#A8D672", "green"], ["Lime Zest", "#A6CE39", "green"],
    ["Clover", "#3E7C3F", "green"], ["Ivy", "#3B5D3A", "green"], ["Matcha", "#9DB36A", "green"],
    ["Celadon", "#ACE1AF", "green"], ["Seafoam", "#93D3B8", "green"], ["Pear", "#C5D86D", "green"],
    ["Kelly Green", "#3FA34D", "green"], ["Bamboo", "#8DA05C", "green"], ["Juniper", "#4B6B58", "green"],
    ["Cactus", "#5F7A56", "green"], ["Artichoke", "#8B9A6B", "green"], ["Avocado", "#6B7B3A", "green"],
    ["Fern Frost", "#CFE3C6", "green"], ["Thyme", "#6E7F5F", "green"], ["Rosemary", "#55694F", "green"],
    ["Laurel", "#7A8F5E", "green"], ["Willow", "#9CAE8B", "green"], ["Pea Shoot", "#BCD58A", "green"],
    ["Mint Leaf", "#8FD6A8", "green"], ["Wasabi", "#A8BF5F", "green"],
    // + blue (nouvelles couleurs)
    ["Cobalt", "#2F5BB7", "blue"], ["Sapphire", "#1E3F8F", "blue"], ["Powder Blue", "#BFD8EC", "blue"],
    ["Baby Blue", "#CFE4F5", "blue"], ["Denim", "#3F5F8F", "blue"], ["Steel Blue", "#5A7FA3", "blue"],
    ["Slate Blue", "#5B6E91", "blue"], ["Dusk Blue", "#46567A", "blue"], ["Ocean Deep", "#0F3B5C", "blue"],
    ["Azure Sky", "#3B9AE1", "blue"], ["Cerulean", "#2A7FB8", "blue"], ["Peacock", "#1B7A8A", "blue"],
    ["Aqua Mist", "#BFE6E6", "blue"], ["Storm Cloud", "#6F7F8F", "blue"], ["Harbor Gray", "#8CA0AE", "blue"],
    ["Indigo", "#3A3F8F", "blue"], ["Mineral Blue", "#5F8FA8", "blue"], ["Teal Ink", "#0F4C54", "blue"],
    ["Blue Spruce", "#3F6F73", "blue"], ["Caribbean", "#1FA7B5", "blue"], ["Cyan Mist", "#9ADBE0", "blue"],
    ["Moonlit Sea", "#2B5A7A", "blue"], ["Blueberry", "#3D4F8C", "blue"], ["Tidal Pool", "#4DB6AC", "blue"],
    // + brown (nouvelles couleurs)
    ["Chestnut", "#6B3E2E", "brown"], ["Cocoa Bean", "#4A2C21", "brown"], ["Hazelnut", "#A3724A", "brown"],
    ["Latte", "#C8A98B", "brown"], ["Cappuccino", "#B08F76", "brown"], ["Tobacco", "#7B5230", "brown"],
    ["Cinnamon Stick", "#9C5B3A", "brown"], ["Umber", "#635147", "brown"], ["Sepia", "#704214", "brown"],
    ["Toffee", "#B07A4E", "brown"], ["Pecan", "#8A5A3C", "brown"], ["Driftwood", "#AF9B86", "brown"],
    ["Taupe", "#8B7D72", "brown"], ["Mushroom", "#B7A99A", "brown"], ["Biscuit", "#E3CDA8", "brown"],
    ["Camel", "#C19A6B", "brown"], ["Khaki Dust", "#C3B091", "brown"], ["Dark Roast", "#2F1E17", "brown"],
    ["Truffle", "#4E3B33", "brown"], ["Clay Pot", "#A86B4E", "brown"], ["Burlap", "#B49A78", "brown"],
    ["Almond", "#E4CFB4", "brown"],
    // + neutral (nouvelles couleurs)
    ["Graphite", "#3A3A3F", "neutral"], ["Slate", "#5A6068", "neutral"], ["Ash", "#B5B1AC", "neutral"],
    ["Fog", "#D5D5D3", "neutral"], ["Cloud", "#F3F4F6", "neutral"], ["Silver Birch", "#C8C5BD", "neutral"],
    ["Pebble", "#A59F96", "neutral"], ["Smoke", "#6E6A6C", "neutral"], ["Iron", "#48464B", "neutral"],
    ["Oatmeal", "#E2D9C8", "neutral"], ["Greige", "#B9AFA2", "neutral"], ["Dove", "#9A9AA0", "neutral"],
    ["Parchment", "#EADFC8", "neutral"]
].map(([name, hex, family]) => ({ name, hex, family }));

const FAMILIES = ["purple", "pink", "red", "orange", "yellow", "green", "blue", "brown", "neutral"];

/* ---------- Ambiances du générateur ----------
   Chaque ambiance = 5 emplacements [teinte, saturation, clarté] */

const MOODS = {
    botanical: [
        { hue: [272, 300], sat: [42, 62], light: [14, 24] },
        { hue: [272, 296], sat: [45, 62], light: [38, 50] },
        { hue: [72, 100],  sat: [24, 42], light: [20, 30] },
        { hue: [270, 300], sat: [18, 32], light: [52, 64] },
        { hue: [285, 320], sat: [22, 40], light: [80, 90] }
    ],
    floral: [
        { hue: [338, 356], sat: [55, 72], light: [28, 38] },
        { hue: [340, 360], sat: [55, 72], light: [58, 68] },
        { hue: [350, 372], sat: [42, 62], light: [76, 86] },
        { hue: [110, 150], sat: [18, 34], light: [38, 50] },
        { hue: [38, 52],   sat: [70, 90], light: [58, 70] }
    ],
    earthy: [
        { hue: [8, 22],    sat: [52, 70], light: [28, 38] },
        { hue: [18, 34],   sat: [36, 52], light: [60, 72] },
        { hue: [72, 100],  sat: [14, 28], light: [24, 32] },
        { hue: [150, 190], sat: [16, 30], light: [68, 80] },
        { hue: [42, 52],   sat: [74, 92], light: [58, 68] }
    ],
    dusk: [
        { hue: [222, 246], sat: [34, 52], light: [14, 22] },
        { hue: [252, 276], sat: [38, 56], light: [38, 52] },
        { hue: [328, 352], sat: [38, 56], light: [58, 70] },
        { hue: [16, 32],   sat: [58, 78], light: [66, 78] },
        { hue: [42, 54],   sat: [60, 84], light: [78, 88] }
    ]
};
