const products = [
    // --- Cooking Oils ---
    {
        id: "oil-kings-5l",
        name: "Devon King's Vegetable Oil",
        category: "oils",
        price: 13500,
        unit: "5 Liters Jerrycan",
        description: "Premium quality double-refined pure vegetable oil. Cholesterol-free, fortified with Vitamin A. Perfect for all frying and cooking needs.",
        inStock: true,
        // Custom SVG Bottle with Gold liquid
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <rect x="35" y="10" width="30" height="8" rx="2" fill="#d97706" />
            <rect x="42" y="18" width="16" height="12" fill="#1e1b4b" />
            <path d="M25,30 L75,30 L80,90 A5,5 0 0,1 75,95 L25,95 A5,5 0 0,1 20,90 Z" fill="#fbbf24" opacity="0.9" />
            <rect x="23" y="33" width="54" height="59" rx="3" fill="#f59e0b" />
            <rect x="28" y="45" width="44" height="25" rx="2" fill="#ffffff" />
            <text x="50" y="55" font-family="'Outfit', sans-serif" font-weight="700" font-size="6" fill="#4c1d95" text-anchor="middle">DEVON KING'S</text>
            <text x="50" y="63" font-family="'Inter', sans-serif" font-size="4" fill="#d97706" text-anchor="middle">Vegetable Oil | 5L</text>
            <path d="M40,25 C45,25 45,20 50,20 C55,20 55,25 60,25" stroke="#ffffff" stroke-width="2" fill="none" />
        </svg>`
    },
    {
        id: "oil-kings-2l",
        name: "Devon King's Vegetable Oil",
        category: "oils",
        price: 5800,
        unit: "2 Liters Bottle",
        description: "Pure vegetable oil in a handy 2L bottle. Clean, fresh, and healthy for cooking, baking, and deep frying.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <rect x="40" y="10" width="20" height="6" rx="1" fill="#d97706" />
            <rect x="45" y="16" width="10" height="14" fill="#1e1b4b" />
            <path d="M30,30 L70,30 L75,90 A5,5 0 0,1 70,95 L30,95 A5,5 0 0,1 25,90 Z" fill="#fbbf24" />
            <rect x="28" y="32" width="44" height="60" rx="3" fill="#f59e0b" />
            <rect x="32" y="48" width="36" height="22" rx="2" fill="#ffffff" />
            <text x="50" y="57" font-family="'Outfit', sans-serif" font-weight="700" font-size="5" fill="#4c1d95" text-anchor="middle">DEVON KING'S</text>
            <text x="50" y="64" font-family="'Inter', sans-serif" font-size="3.5" fill="#d97706" text-anchor="middle">Pure Veg Oil | 2L</text>
        </svg>`
    },
    {
        id: "oil-mamador-3.8l",
        name: "Mamador Vegetable Oil",
        category: "oils",
        price: 11200,
        unit: "3.8 Liters Jerrycan",
        description: "Heart-friendly cooking oil, 100% pure vegetable oil, loaded with Vitamins A and E. Recommended for healthy living.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <rect x="36" y="12" width="28" height="6" rx="2" fill="#dc2626" />
            <rect x="43" y="18" width="14" height="10" fill="#1e1b4b" />
            <rect x="22" y="28" width="56" height="67" rx="6" fill="#eab308" />
            <rect x="25" y="31" width="50" height="61" rx="4" fill="#ca8a04" />
            <rect x="30" y="45" width="40" height="26" rx="2" fill="#ffffff" />
            <rect x="30" y="45" width="40" height="4" fill="#dc2626" />
            <text x="50" y="58" font-family="'Outfit', sans-serif" font-weight="700" font-size="6" fill="#dc2626" text-anchor="middle">MAMADOR</text>
            <text x="50" y="65" font-family="'Inter', sans-serif" font-size="4" fill="#15803d" text-anchor="middle">100% Pure Oil | 3.8L</text>
        </svg>`
    },
    {
        id: "oil-grand-3l",
        name: "Grand Pure Soya Oil",
        category: "oils",
        price: 8900,
        unit: "3 Liters Bottle",
        description: "100% pure soybean oil, lightweight and heart-healthy. Rich in Omega-3 fatty acids. Ideal for stir-fries and salads.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <rect x="42" y="10" width="16" height="6" rx="1" fill="#16a34a" />
            <rect x="46" y="16" width="8" height="12" fill="#1e1b4b" />
            <path d="M32,28 L68,28 L72,90 A4,4 0 0,1 68,94 L32,94 A4,4 0 0,1 28,90 Z" fill="#fef08a" />
            <rect x="30" y="30" width="40" height="62" rx="4" fill="#facc15" />
            <rect x="34" y="46" width="32" height="24" rx="2" fill="#ffffff" />
            <rect x="34" y="46" width="32" height="3" fill="#16a34a" />
            <text x="50" y="58" font-family="'Outfit', sans-serif" font-weight="700" font-size="6" fill="#16a34a" text-anchor="middle">GRAND</text>
            <text x="50" y="65" font-family="'Inter', sans-serif" font-size="4" fill="#ca8a04" text-anchor="middle">Pure Soya Oil | 3L</text>
        </svg>`
    },
    {
        id: "oil-palm-5l",
        name: "Premium Red Palm Oil",
        category: "oils",
        price: 6500,
        unit: "5 Liters Jerrycan",
        description: "Locally-sourced, double-filtered traditional red palm oil. 100% organic, direct from the mill. Excellent flavor for local dishes.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <rect x="35" y="10" width="30" height="8" rx="2" fill="#1e1b4b" />
            <rect x="42" y="18" width="16" height="12" fill="#1e1b4b" />
            <path d="M25,30 L75,30 L80,90 A5,5 0 0,1 75,95 L25,95 A5,5 0 0,1 20,90 Z" fill="#b91c1c" />
            <rect x="23" y="33" width="54" height="59" rx="3" fill="#991b1b" />
            <rect x="28" y="45" width="44" height="25" rx="2" fill="#ffffff" />
            <text x="50" y="55" font-family="'Outfit', sans-serif" font-weight="700" font-size="6" fill="#1e1b4b" text-anchor="middle">PALM OIL</text>
            <text x="50" y="63" font-family="'Inter', sans-serif" font-size="4" fill="#b91c1c" text-anchor="middle">Premium Red | 5L</text>
        </svg>`
    },
    {
        id: "oil-palm-25l",
        name: "Premium Red Palm Oil (Bulk)",
        category: "oils",
        price: 31000,
        unit: "25 Liters Keg",
        description: "Bulk wholesale size premium red palm oil. Preferred by restaurants, caterers, and wholesale distributors. 100% natural and rich color.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <rect x="30" y="10" width="40" height="10" rx="3" fill="#1e1b4b" />
            <rect x="20" y="20" width="60" height="75" rx="8" fill="#7f1d1d" />
            <rect x="23" y="23" width="54" height="69" rx="5" fill="#991b1b" />
            <rect x="27" y="42" width="46" height="30" rx="3" fill="#ffffff" />
            <text x="50" y="54" font-family="'Outfit', sans-serif" font-weight="700" font-size="6.5" fill="#1e1b4b" text-anchor="middle">PURE RED PALM</text>
            <text x="50" y="63" font-family="'Inter', sans-serif" font-size="4" fill="#b91c1c" text-anchor="middle">Wholesale Keg | 25L</text>
            <path d="M22,35 L22,75" stroke="#7f1d1d" stroke-width="3" stroke-linecap="round" />
            <path d="M78,35 L78,75" stroke="#7f1d1d" stroke-width="3" stroke-linecap="round" />
        </svg>`
    },

    // --- Provisions & Dairy ---
    {
        id: "prov-peak-milk-tin",
        name: "Peak Milk Powder (Tin)",
        category: "provisions",
        price: 3800,
        unit: "400g Tin",
        description: "Classic rich, creamy, full-cream milk powder. Packed with essential vitamins and calcium. The perfect breakfast companion.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <rect x="25" y="15" width="50" height="70" rx="5" fill="#e2e8f0" />
            <rect x="23" y="12" width="54" height="4" fill="#94a3b8" />
            <rect x="23" y="84" width="54" height="4" fill="#94a3b8" />
            <rect x="25" y="16" width="50" height="68" fill="#1d4ed8" />
            <rect x="25" y="32" width="50" height="35" fill="#ffffff" />
            <path d="M25,32 Q50,45 75,32 L75,42 Q50,55 25,42 Z" fill="#60a5fa" />
            <text x="50" y="27" font-family="'Outfit', sans-serif" font-weight="700" font-size="8" fill="#ffffff" text-anchor="middle">Peak</text>
            <text x="50" y="60" font-family="'Outfit', sans-serif" font-weight="700" font-size="5" fill="#1d4ed8" text-anchor="middle">FULL CREAM</text>
            <text x="50" y="65" font-family="'Inter', sans-serif" font-size="3" fill="#1e293b" text-anchor="middle">Milk Powder | 400g</text>
        </svg>`
    },
    {
        id: "prov-milo-400g",
        name: "Milo Chocolate Beverage",
        category: "provisions",
        price: 3200,
        unit: "400g Tin",
        description: "Rich, chocolate malt beverage packed with Activ-Go nutrients. Excellent energy builder for adults and active kids.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <rect x="25" y="15" width="50" height="70" rx="5" fill="#e2e8f0" />
            <rect x="23" y="12" width="54" height="4" fill="#94a3b8" />
            <rect x="23" y="84" width="54" height="4" fill="#94a3b8" />
            <rect x="25" y="16" width="50" height="68" fill="#15803d" />
            <rect x="25" y="35" width="50" height="28" fill="#166534" />
            <ellipse cx="50" cy="49" rx="18" ry="12" fill="#ffffff" />
            <text x="50" y="29" font-family="'Outfit', sans-serif" font-weight="900" font-size="10" fill="#ffffff" text-anchor="middle">MILO</text>
            <text x="50" y="52" font-family="'Outfit', sans-serif" font-weight="700" font-size="4" fill="#15803d" text-anchor="middle">ACTIV-GO</text>
            <text x="50" y="75" font-family="'Inter', sans-serif" font-size="4.5" fill="#facc15" text-anchor="middle">Nestle.</text>
        </svg>`
    },
    {
        id: "prov-sugar-stlouis",
        name: "St. Louis Sugar Cubes",
        category: "provisions",
        price: 1800,
        unit: "500g Box",
        description: "High-quality, refined granulated white sugar compressed into convenient cubes. Dissolves cleanly and sweetens perfectly.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <rect x="20" y="25" width="60" height="50" rx="3" fill="#1d4ed8" />
            <rect x="23" y="28" width="54" height="44" rx="2" fill="#1e40af" />
            <rect x="28" y="38" width="44" height="24" rx="2" fill="#ffffff" />
            <text x="50" y="47" font-family="'Outfit', sans-serif" font-weight="700" font-size="6" fill="#b91c1c" text-anchor="middle">ST. LOUIS</text>
            <text x="50" y="54" font-family="'Inter', sans-serif" font-size="3" fill="#1d4ed8" text-anchor="middle">SUGAR CUBES</text>
            <rect x="33" y="57" width="6" height="4" fill="#f8fafc" />
            <rect x="41" y="57" width="6" height="4" fill="#f8fafc" />
            <rect x="49" y="57" width="6" height="4" fill="#f8fafc" />
            <rect x="57" y="57" width="6" height="4" fill="#f8fafc" />
        </svg>`
    },
    {
        id: "prov-lipton-50",
        name: "Lipton Yellow Label Tea",
        category: "provisions",
        price: 1100,
        unit: "50 Tea Bags",
        description: "Rich, natural black tea leaves selected from quality gardens. Packed with antioxidant flavonoids. Warm and invigorating.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <rect x="18" y="25" width="64" height="50" rx="4" fill="#eab308" />
            <rect x="21" y="28" width="58" height="44" rx="2" fill="#ca8a04" />
            <rect x="35" y="35" width="30" height="30" rx="15" fill="#dc2626" />
            <rect x="37" y="37" width="26" height="26" rx="13" fill="#facc15" />
            <text x="50" y="50" font-family="'Outfit', sans-serif" font-weight="900" font-size="5" fill="#1e1b4b" text-anchor="middle">Lipton</text>
            <text x="50" y="55" font-family="'Inter', sans-serif" font-size="2.5" fill="#dc2626" text-anchor="middle">YELLOW LABEL</text>
            <text x="50" y="67" font-family="'Inter', sans-serif" font-size="3" fill="#ffffff" text-anchor="middle">50 TEA BAGS</text>
        </svg>`
    },
    {
        id: "prov-cornflakes-kellogg",
        name: "Kellogg's Corn Flakes",
        category: "provisions",
        price: 2900,
        unit: "350g Pack",
        description: "Golden crispy corn flakes from the original brand. Fortified with 8 vitamins and minerals. Healthy and delicious cereal.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <rect x="22" y="15" width="56" height="70" rx="3" fill="#dc2626" />
            <rect x="25" y="18" width="50" height="64" fill="#ffffff" />
            <path d="M25,18 L75,18 L75,38 L25,48 Z" fill="#fee2e2" />
            <text x="50" y="32" font-family="'Outfit', sans-serif" font-weight="900" font-size="8" fill="#dc2626" text-anchor="middle">Kellogg's</text>
            <text x="50" y="44" font-family="'Outfit', sans-serif" font-weight="700" font-size="5" fill="#16a34a" text-anchor="middle">CORN FLAKES</text>
            <ellipse cx="50" cy="65" rx="16" ry="8" fill="#eab308" />
            <path d="M45,63 C46,58 54,58 55,63" stroke="#ffffff" stroke-width="1.5" fill="none" />
        </svg>`
    },
    {
        id: "prov-danomilk",
        name: "Dano Slim Milk Powder",
        category: "provisions",
        price: 3400,
        unit: "360g Sachet",
        description: "Rich and creamy instant milk powder, easily soluble in hot or cold water. Enriched with essential vitamins.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <path d="M22,20 L78,20 L74,85 A5,5 0 0,1 69,90 L31,90 A5,5 0 0,1 26,85 Z" fill="#1e3a8a" />
            <path d="M25,23 L75,23 L71,83 L29,83 Z" fill="#2563eb" />
            <ellipse cx="50" cy="50" rx="20" ry="12" fill="#ffffff" />
            <text x="50" y="38" font-family="'Outfit', sans-serif" font-weight="800" font-size="8" fill="#ffffff" text-anchor="middle">DANO</text>
            <text x="50" y="52" font-family="'Outfit', sans-serif" font-weight="700" font-size="5.5" fill="#1e3a8a" text-anchor="middle">MILK</text>
            <text x="50" y="70" font-family="'Inter', sans-serif" font-weight="700" font-size="4.5" fill="#22c55e" text-anchor="middle">SLIM</text>
        </svg>`
    },

    // --- Packaged Foods ---
    {
        id: "food-spag-gp",
        name: "Golden Penny Spaghetti",
        category: "packaged",
        price: 1100,
        unit: "500g Pack",
        description: "Nigeria's number one spaghetti brand. Made from premium durum wheat semolina. Non-sticky, long, and delicious.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <rect x="15" y="35" width="70" height="30" rx="3" fill="#eab308" />
            <rect x="18" y="38" width="64" height="24" rx="2" fill="#ca8a04" />
            <rect x="30" y="44" width="40" height="12" rx="1" fill="#dc2626" />
            <text x="50" y="50" font-family="'Outfit', sans-serif" font-weight="700" font-size="4" fill="#ffffff" text-anchor="middle">GOLDEN PENNY</text>
            <text x="50" y="54" font-family="'Inter', sans-serif" font-size="2.5" fill="#facc15" text-anchor="middle">SPAGHETTI | 500G</text>
            <path d="M10,40 L90,40 M10,45 L90,45 M10,50 L90,50 M10,55 L90,55 M10,60 L90,60" stroke="#facc15" stroke-width="0.8" opacity="0.4" />
        </svg>`
    },
    {
        id: "food-indomie-carton",
        name: "Indomie Chicken Noodles (Carton)",
        category: "packaged",
        price: 14500,
        unit: "Carton of 40 Packs",
        description: "Bulk wholesale pack of Indomie instant noodles, chicken flavor (70g). Super fast to cook, highly delicious.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <rect x="18" y="20" width="64" height="60" rx="4" fill="#d97706" />
            <rect x="22" y="24" width="56" height="52" rx="2" fill="#f59e0b" />
            <rect x="26" y="35" width="48" height="30" rx="2" fill="#ffffff" />
            <rect x="26" y="35" width="48" height="4" fill="#dc2626" />
            <text x="50" y="48" font-family="'Outfit', sans-serif" font-weight="900" font-size="8" fill="#dc2626" text-anchor="middle">Indomie</text>
            <text x="50" y="55" font-family="'Inter', sans-serif" font-weight="700" font-size="3.5" fill="#16a34a" text-anchor="middle">Instant Noodles</text>
            <text x="50" y="61" font-family="'Inter', sans-serif" font-size="3" fill="#1e1b4b" text-anchor="middle">CHICKEN | 40 PACKS</text>
            <line x1="22" y1="24" x2="78" y2="76" stroke="#ca8a04" stroke-width="1" stroke-dasharray="2,2" />
        </svg>`
    },
    {
        id: "food-semo-dangote",
        name: "Dangote Semolina",
        category: "packaged",
        price: 6800,
        unit: "5kg Bag",
        description: "Fortified semolina made from premium wheat. High nutritional value, smooth texture, and yields perfectly. Easy to prepare.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <path d="M25,25 L75,25 L70,90 A6,6 0 0,1 64,96 L36,96 A6,6 0 0,1 30,90 Z" fill="#eae5d9" />
            <path d="M27,27 L73,27 L69,87 L31,87 Z" fill="#f4f1ea" />
            <rect x="33" y="36" width="34" height="40" rx="3" fill="#dc2626" />
            <text x="50" y="48" font-family="'Outfit', sans-serif" font-weight="800" font-size="5.5" fill="#ffffff" text-anchor="middle">DANGOTE</text>
            <text x="50" y="55" font-family="'Outfit', sans-serif" font-weight="700" font-size="5" fill="#facc15" text-anchor="middle">SEMOLINA</text>
            <text x="50" y="65" font-family="'Inter', sans-serif" font-size="4" fill="#ffffff" text-anchor="middle">5kg</text>
            <path d="M30,22 Q50,28 70,22 L72,25 Q50,31 28,25 Z" fill="#991b1b" />
        </svg>`
    },
    {
        id: "food-wheat-honeywell",
        name: "Honeywell Wheat Meal",
        category: "packaged",
        price: 3600,
        unit: "2kg Bag",
        description: "100% whole wheat meal. Rich in fiber, iron, and proteins. Light on the stomach and good for all ages.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <path d="M25,25 L75,25 L70,90 A6,6 0 0,1 64,96 L36,96 A6,6 0 0,1 30,90 Z" fill="#b45309" />
            <path d="M27,27 L73,27 L69,87 L31,87 Z" fill="#d97706" />
            <rect x="33" y="36" width="34" height="40" rx="3" fill="#1e1b4b" />
            <text x="50" y="47" font-family="'Outfit', sans-serif" font-weight="800" font-size="5" fill="#ca8a04" text-anchor="middle">HONEYWELL</text>
            <text x="50" y="54" font-family="'Outfit', sans-serif" font-weight="700" font-size="5.5" fill="#ffffff" text-anchor="middle">WHEAT</text>
            <text x="50" y="64" font-family="'Inter', sans-serif" font-size="4" fill="#ca8a04" text-anchor="middle">2kg</text>
            <path d="M30,22 Q50,28 70,22 L72,25 Q50,31 28,25 Z" fill="#78350f" />
        </svg>`
    },

    // --- Household & Toiletries ---
    {
        id: "house-sunlight-2kg",
        name: "Sunlight Detergent Powder",
        category: "household",
        price: 4500,
        unit: "2kg Bag",
        description: "Sunlight multi-purpose detergent powder. Offers spring sensation fragrance and visual clean. Tough on grease and dirt.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <path d="M22,22 L78,22 L73,85 A5,5 0 0,1 68,90 L32,90 A5,5 0 0,1 27,85 Z" fill="#0284c7" />
            <path d="M25,25 L75,25 L71,83 L29,83 Z" fill="#0ea5e9" />
            <ellipse cx="50" cy="50" rx="18" ry="12" fill="#facc15" />
            <text x="50" y="40" font-family="'Outfit', sans-serif" font-weight="900" font-size="8" fill="#ffffff" stroke="#0284c7" stroke-width="0.5" text-anchor="middle">SUNLIGHT</text>
            <text x="50" y="52" font-family="'Outfit', sans-serif" font-weight="700" font-size="4.5" fill="#dc2626" text-anchor="middle">SPRING SENSATION</text>
            <text x="50" y="70" font-family="'Inter', sans-serif" font-weight="700" font-size="4" fill="#ffffff" text-anchor="middle">2kg</text>
            <circle cx="28" cy="35" r="4" fill="#ffffff" opacity="0.6" />
            <circle cx="72" cy="38" r="3" fill="#ffffff" opacity="0.6" />
            <circle cx="33" cy="75" r="5" fill="#ffffff" opacity="0.6" />
        </svg>`
    },
    {
        id: "house-dettol-250",
        name: "Dettol Antiseptic Liquid",
        category: "household",
        price: 2400,
        unit: "250ml Bottle",
        description: "Trusted antiseptic liquid. Kills 99.9% of germs. Ideal for first aid, bathing, laundry, and cleaning surfaces.",
        inStock: true,
        image: `<svg viewBox="0 0 100 100" class="product-svg">
            <rect x="42" y="10" width="16" height="8" rx="1" fill="#ffffff" stroke="#16a34a" stroke-width="1" />
            <rect x="45" y="18" width="10" height="12" fill="#e2e8f0" />
            <path d="M32,30 L68,30 L72,88 A4,4 0 0,1 68,92 L32,92 A4,4 0 0,1 28,88 Z" fill="#ea580c" opacity="0.8" />
            <rect x="30" y="32" width="40" height="58" rx="4" fill="#d97706" opacity="0.95" />
            <rect x="35" y="44" width="30" height="28" rx="2" fill="#ffffff" />
            <path d="M40,58 L60,58 M50,48 L50,68" stroke="#16a34a" stroke-width="3" stroke-linecap="round" />
            <text x="50" y="82" font-family="'Outfit', sans-serif" font-weight="900" font-size="5" fill="#ffffff" text-anchor="middle">DETTOL</text>
        </svg>`
    }
];

if (typeof module !== 'undefined') {
    module.exports = products;
}
