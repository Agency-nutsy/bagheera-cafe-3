"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import BurgundyWaveSection from "@/components/BurgundyWaveSection";
import pizzaRealImg from "@/assets/optimized/paneer-tikka-pizza-real.webp";
import crispyMacroImg from "@/assets/optimized/crispy-starter-macro.webp";
import malaiPlatterImg from "@/assets/optimized/malai-platter.webp";
import platterComboImg from "@/assets/optimized/starter-platter-combo.webp";

type MenuItem = {
  name: string;
  desc?: string;
  price?: string | number;
  prices?: (string | number)[];
};
type MenuSection = { title?: string; items: MenuItem[] };
type MenuCategory = {
  id: string;
  category: string;
  emoji: string;
  columns?: string[];
  sections: MenuSection[];
};

const menuData: MenuCategory[] = [
  // ── FOOD MENU ──
  {
    id: "small-platters", category: "Small Platters", emoji: "🧆",
    sections: [
      { title: "Veg", items: [
        { name: "CHEESE CORN BALLS", desc: "Grated cheese crush corn with balls in mayo pesto dip", price: 389 },
        { name: "NACHOS WITH CHEESE", desc: "Nachos with salsa and cheese", price: 279 },
        { name: "FRENCH FRIES", price: 349 }, { name: "PERI-PERI FRENCH FRIES", price: 379 },
        { name: "HUMMUS PITA BREAD", price: 349 }, { name: "HUMMUS BBQ", price: 449 },
        { name: "GARLIC BREAD WITH CHEESE", price: 349 },
      ]},
      { title: "Non-Veg", items: [
        { name: "CHICKEN NUGGETS", price: 599 }, { name: "HUMMUS BBQ CHICKEN", price: 499 },
      ]},
    ],
  },
  {
    id: "momos", category: "Momos", emoji: "🥟",
    columns: ["Veg", "Non-Veg"],
    sections: [{ items: [
      { name: "DIM SIM MOMOS", prices: [319, 419] }, { name: "FRIED MOMOS", prices: [319, 419] },
      { name: "CRISPY MOMOS", prices: [349, 449] }, { name: "TANDOORI MOMOS", prices: [379, 489] },
    ]}],
  },
  {
    id: "pasta", category: "Pasta", emoji: "🍝",
    columns: ["Veg", "Non-Veg"],
    sections: [{ items: [
      { name: "ALFREDO PASTA", prices: [349, 499] }, { name: "ARRABIATA PASTA", prices: [349, 499] },
      { name: "MIX SAUCE PASTA", prices: [389, 484] }, { name: "SPAGHETTI PASTA", prices: [349, 499] },
      { name: "MAKHNI PASTA", prices: [349, 449] }, { name: "TANDOORI SAUCE PASTA", prices: [369, 469] },
    ]}],
  },
  {
    id: "platters", category: "Platters", emoji: "🍱",
    columns: ["Veg", "Non-Veg"],
    sections: [{ items: [
      { name: "TANDOORI PLATTER", prices: [799, 999] }, { name: "CHINESE PLATTER", prices: [799, 999] },
    ]}],
  },
  {
    id: "salad", category: "Salad", emoji: "🥗",
    columns: ["Veg", "Non-Veg"],
    sections: [{ items: [
      { name: "ORIENTAL SALAD", desc: "Veg: Cucumber, tomato, paneer, bell peppers | Non-Veg: add boiled chicken", prices: [299, 349] },
      { name: "MIX FRUIT SALAD", desc: "Veg: Apple, pomegranate, lettuce, walnut | Non-Veg: add boiled chicken", prices: [299, 349] },
      { name: "GREEK SALAD", prices: [299, 349] },
      { name: "MIX FRUIT PLATTER", prices: [999, "-"] },
    ]}],
  },
  {
    id: "noodles", category: "Noodles", emoji: "🍜",
    columns: ["Veg", "Non-Veg"],
    sections: [{ items: [
      { name: "NOODLES", prices: [389, 489] }, { name: "HAKKA NOODLES", prices: [399, 499] },
      { name: "CHILLI GARLIC NOODLES", prices: [399, 499] }, { name: "SINGAPORE NOODLES", prices: [419, 519] },
      { name: "SCHEZWAN NOODLES", prices: [399, 499] }, { name: "BUTTER FRIED NOODLES", prices: [399, 499] },
    ]}],
  },
  {
    id: "rice", category: "Rice", emoji: "🍚",
    columns: ["Veg", "Egg", "Chicken"],
    sections: [{ items: [
      { name: "STEAM RICE", prices: [249, "-", "-"] }, { name: "JEERA RICE", prices: [269, "-", "-"] },
      { name: "MIX VEG PULAO", prices: [279, "-", "-"] }, { name: "BIRYANI", prices: [349, 369, 399] },
      { name: "FRIED RICE", prices: [249, 359, 389] },
    ]}],
  },
  {
    id: "sizzlers", category: "Sizzlers", emoji: "💨",
    columns: ["Veg", "Non-Veg"],
    sections: [{ items: [
      { name: "COTTAGE CHEESE SIZZLER", desc: "Veg: Wok tossed noodles, burnt garlic vegetables, masala fries", prices: [419, 549] },
      { name: "PERI PERI SIZZLER", desc: "Veg: Crumble fried cottage cheese, chilli rice, sautéed veg, fries", prices: [419, 549] },
      { name: "BBQ SIZZLER", prices: [439, 559] },
    ]}],
  },
  {
    id: "burgers", category: "Burgers", emoji: "🍔",
    columns: ["Veg", "Non-Veg"],
    sections: [{ items: [
      { name: "BURGER WITH FRIES", prices: [249, 339] }, { name: "CHEESE BURGER WITH FRIES", prices: [299, 359] },
    ]}],
  },
  {
    id: "sandwich", category: "Sandwich", emoji: "🥪",
    sections: [{ items: [
      { name: "VEG GRILLED SANDWICH", price: 279 }, { name: "GRILLED PANEER SANDWICH", price: 299 },
      { name: "VEG GRILLED CHEESE SANDWICH", price: 299 }, { name: "GRILLED CHICKEN SANDWICH", price: 349 },
    ]}],
  },
  {
    id: "veg-pizza", category: "Veg Pizza", emoji: "🍕",
    sections: [{ title: "Veg Pizza", items: [
      { name: "VEG FARM FRESH PIZZA", price: 449 }, { name: "PANEER MAKHANI PIZZA", price: 469 },
      { name: "CLASSIC MARGHERITA PIZZA", price: 399 }, { name: "VEG MOMOS VEG PIZZA", price: 499 },
      { name: "CHINA GATE PIZZA", price: 499 }, { name: "CHILLI PANEER PIZZA", price: 499 },
      { name: "PANEER TIKKA PIZZA", price: 499 }, { name: "LOVERS PIZZA", price: 479 },
    ]}],
  },
  {
    id: "non-veg-pizza", category: "Non-Veg Pizza", emoji: "🍕",
    sections: [{ title: "Non-Veg Pizza", items: [
      { name: "PERI-PERI SPICED CHICKEN PIZZA", price: 599 }, { name: "CHICKEN TIKKA PIZZA", price: 599 },
      { name: "BUTTER CHICKEN PIZZA", price: 599 }, { name: "CHILLI CHICKEN PIZZA", price: 599 },
      { name: "BBQ PIZZA", price: 599 },
    ]}],
  },
  {
    id: "chinese-starters", category: "Chinese Starters", emoji: "🥢",
    sections: [
      { title: "Veg", items: [
        { name: "VEG SPRING ROLL", price: 399 }, { name: "VEG DRAGON ROLL", price: 419 },
        { name: "CIGAR ROLL", price: 419 }, { name: "CHILLI POTATO", price: 399 },
        { name: "HONEY CHILLI POTATO", price: 419 }, { name: "VEG MANCHURIAN DRY", price: 399 },
        { name: "VEG MANCHURIAN GRAVY", price: 399 }, { name: "CHILLI PANEER DRY", price: 399 },
        { name: "CHILLI PANEER GRAVY", price: 419 }, { name: "CRISPY PANEER", price: 399 },
        { name: "CHILLI CHAAP", price: 419 }, { name: "CHILLI MUSHROOM", price: 399 },
        { name: "PANEER 65", price: 399 }, { name: "CRISPY CORN", price: 399 },
        { name: "CRISPY VEG SALT & PEPPER", price: 399 }, { name: "BAGHEERA SPL STARTER", price: 449 },
      ]},
      { title: "Non-Veg", items: [
        { name: "CHICKEN LOLLIPOP", price: 599 }, { name: "CHILLI CHICKEN DRY", price: 579 },
        { name: "CHILLI CHICKEN GRAVY", price: 589 }, { name: "DRUMS OF HEAVEN", price: 599 },
        { name: "CRISPY CHICKEN SALT & PEPPER", price: 599 },
      ]},
    ],
  },
  {
    id: "tandoori-starters", category: "Tandoori Starters", emoji: "🔥",
    sections: [
      { title: "Veg", items: [
        { name: "DAHI KE SHOLEY", price: 399 }, { name: "MALAI CHAAP", price: 389 },
        { name: "MASALA CHAAP", price: 399 }, { name: "PANEER TIKKA", price: 399 },
        { name: "PANEER PAHADI TIKKA", price: 399 }, { name: "AFGHANI PANEER TIKKA", price: 399 },
        { name: "VEG SEEKH KABAB", price: 389 }, { name: "HARA BHARA KABAB", price: 389 },
        { name: "MUSHROOM MASTANA", price: 399 }, { name: "DAHI KA KABAB", price: 389 },
      ]},
      { title: "Non-Veg", items: [
        { name: "TANDOORI CHICKEN", price: 599 }, { name: "CHICKEN TIKKA", price: 599 },
        { name: "CHICKEN MALAI TIKKA", price: 599 }, { name: "CHICKEN SEEKH KABAB", price: 599 },
        { name: "FISH TIKKA", price: 799 },
      ]},
    ],
  },
  {
    id: "bread", category: "Bread", emoji: "🫓",
    sections: [{ items: [
      { name: "TANDOORI ROTI", price: 20 }, { name: "TANDOORI BUTTER ROTI", price: 25 },
      { name: "LACCHA PARANTHA", price: 69 }, { name: "GREEN CHILLI PARANTHA", price: 70 },
      { name: "PLAIN NAAN", price: 35 }, { name: "BUTTER NAAN", price: 79 },
      { name: "GARLIC NAAN", price: 89 }, { name: "STUFF NAAN", price: 99 },
      { name: "STUFF PARANTHA", price: 99 },
    ]}],
  },
  {
    id: "main-course", category: "Main Course", emoji: "🍲",
    sections: [
      { title: "Veg", items: [
        { name: "DAL MAKHANI", price: 319 }, { name: "SHAHI PANEER", price: 349 },
        { name: "KADHAI PANEER", price: 389 }, { name: "PANEER LABABDAR", price: 389 },
        { name: "DAL TADKA", price: 299 }, { name: "JEERA ALOO", price: 249 },
        { name: "MUTTER MUSHROOM", price: 399 }, { name: "KADHAI MUSHROOM", price: 399 },
        { name: "MASALA CHAAP GRAVY", price: 299 }, { name: "PANEER DUMIY ADRAK", price: 399 },
        { name: "MIX VEGETABLE", price: 249 }, { name: "GOBHI MASALA ADRAKI", price: 239 },
        { name: "MUSHROOM TAKA TAK", price: 399 },
      ]},
      { title: "Non-Veg", items: [
        { name: "BUTTER CHICKEN", price: 599 }, { name: "CHICKEN LABABDAR", price: 599 },
        { name: "KADHAI CHICKEN", price: 599 }, { name: "HANDI CHICKEN", price: 599 },
        { name: "KALI MIRCH CHICKEN", price: 599 }, { name: "RARA CHICKEN", price: 599 },
        { name: "HOME STYLE CHICKEN", price: 599 },
      ]},
    ],
  },
  {
    id: "accompaniment", category: "Accompaniment", emoji: "🥗",
    sections: [{ items: [
      { name: "FRY PAPAD", price: 60 }, { name: "ROASTED PAPAD", price: 79 },
      { name: "MASALA PAPAD", price: 99 }, { name: "CHEESE MASALA PAPAD", price: 129 },
      { name: "MASALA PEANUT", price: 199 },
    ]}],
  },
  {
    id: "dessert-raita", category: "Dessert & Raita", emoji: "🍨",
    sections: [
      { title: "Dessert", items: [
        { name: "ICE CREAM", desc: "Flavors: Vanilla, Strawberry, Chocolate", price: 149 },
        { name: "GULAB JAMUN", price: 149 },
      ]},
      { title: "Raita", items: [
        { name: "BOONDI RAITA", price: 129 }, { name: "PLAIN CURD", price: 99 },
        { name: "MIX VEG RAITA", price: 149 },
      ]},
    ],
  },
  // ── BAR MENU ──
  {
    id: "beer", category: "Beer", emoji: "🍺",
    columns: ["Pint", "Can", "Bottle"],
    sections: [{ items: [
      { name: "KINGFISHER ULTRA", prices: [399, 449, 749] },
      { name: "TUBORG", prices: [309, 399, 649] },
      { name: "BEERA BOOM", prices: [309, 399, 649] },
      { name: "BIRA WHITE", prices: [349, 449, 649] },
      { name: "MEDUSA", prices: [309, 399, 649] },
      { name: "BUDWEISER LIGHT", prices: [349, 409, 649] },
      { name: "BUDWEISER MAGNUM", prices: [349, 449, 749] },
      { name: "CORONA", prices: [499, "-", "-"] },
      { name: "BREEZER (ANY FLAVOUR)", prices: [299, "-", "-"] },
    ]}],
  },
  {
    id: "vodka-imported", category: "Vodka (Imported)", emoji: "🧊",
    columns: ["30 ML", "60 ML"],
    sections: [{ items: [
      { name: "ABSOLUT", prices: [409, 699] }, { name: "GREY GOOSE", prices: [429, 709] },
    ]}],
  },
  {
    id: "vodka-domestic", category: "Vodka (Domestic)", emoji: "🍸",
    columns: ["30 ML", "60 ML"],
    sections: [{ items: [
      { name: "MAGIC MOMENTS", prices: [299, 549] }, { name: "SMIRNOFF", prices: [319, 569] },
    ]}],
  },
  {
    id: "tequila", category: "Tequila", emoji: "🍋",
    columns: ["30 ML", "60 ML"],
    sections: [{ items: [
      { name: "SAUZA GOLD", prices: [399, 699] }, { name: "SAUZA SILVER", prices: [389, 689] },
      { name: "CAMINO GOLD", prices: [399, 699] }, { name: "CAMINO SILVER", prices: [389, 689] },
    ]}],
  },
  {
    id: "liit", category: "LIIT", emoji: "🍹",
    columns: ["300 ML", "500 ML", "1000 ML"],
    sections: [{ items: [
      { name: "CLASSIC LIIT", prices: [399, 699, 1098] },
      { name: "PEACH LIIT", prices: [399, 699, 1098] },
      { name: "BLUE SEA LIIT", prices: [419, 799, 1198] },
    ]}],
  },
  {
    id: "flavoured-spirits", category: "Flavoured Spirits", emoji: "🍒",
    columns: ["30 ML", "60 ML"],
    sections: [{ items: [
      { name: "BAILEYS", prices: [399, 699] }, { name: "KAHLUA", prices: [399, 699] },
      { name: "JÄGERMEISTER", prices: [399, 699] },
    ]}],
  },
  {
    id: "wine", category: "Wine", emoji: "🍷",
    columns: ["Glass", "Bottle"],
    sections: [{ items: [
      { name: "SULA (RED / WHITE)", prices: [799, 4500] },
      { name: "JACOB'S CREEK (RED / WHITE)", prices: [799, 4500] },
    ]}],
  },
  {
    id: "gin", category: "Gin", emoji: "🌲",
    columns: ["30 ML", "60 ML"],
    sections: [{ items: [
      { name: "BEEFEATER", prices: [399, 749] }, { name: "BOMBAY SAPPHIRE", prices: [399, 749] },
      { name: "HENDRICK'S", prices: [399, 749] },
    ]}],
  },
  {
    id: "rum", category: "Rum", emoji: "🏴‍☠️",
    columns: ["30 ML", "60 ML"],
    sections: [{ items: [
      { name: "OLD MONK DARK", prices: [349, 649] }, { name: "BACARDI (WHITE / BLACK)", prices: [399, 749] },
    ]}],
  },
  {
    id: "imported-whiskey", category: "Imported Whiskey", emoji: "🥃",
    columns: ["30 ML", "60 ML"],
    sections: [{ items: [
      { name: "RED LABEL", prices: [389, 599] }, { name: "BLACK DOG", prices: [369, 599] },
      { name: "BLACK LABEL", prices: [449, 799] }, { name: "JÄGERMEISTER", prices: [449, 799] },
      { name: "CHIVAS REGAL", prices: [449, 799] }, { name: "JIM BEAM", prices: [449, 799] },
      { name: "BALLANTINE'S", prices: [349, 599] }, { name: "JACK DANIEL'S", prices: [449, 599] },
      { name: "JACK DANIEL'S HONEY", prices: [449, 599] }, { name: "ROYAL SALUTE", prices: [1299, 2499] },
      { name: "BLUE LABEL", prices: [1599, 2999] },
    ]}],
  },
  {
    id: "single-malt", category: "Single Malt", emoji: "🥃",
    columns: ["30 ML", "60 ML"],
    sections: [{ items: [
      { name: "GLENFIDDICH 12 YR.", prices: [849, 1599] }, { name: "GLENMORANGIE", prices: [809, 1499] },
      { name: "THE GLENLIVET", prices: [849, 1599] }, { name: "GLENFIDDICH 15 YR.", prices: [1099, 1999] },
    ]}],
  },
  {
    id: "bagheera-cocktails", category: "Bagheera Cocktails", emoji: "🍹",
    sections: [{ items: [
      { name: "RUSSIAN SPECIAL", desc: "Vodka 30 ml, Gin 30 ml, Tequila 15 ml", price: 799 },
      { name: "PINK LADY", desc: "Vodka 15 ml, White Rum 20 ml, Mixed Juice", price: 799 },
      { name: "ARABIAN NIGHT (MUST TRY)", desc: "Vodka 20 ml, Gin 20 ml, Egg White, Mixed Juice", price: 799 },
      { name: "WHITE RUSSIAN", desc: "Vodka 45 ml, Kahlua 15 ml", price: 799 },
    ]}],
  },
  {
    id: "classic-cocktails", category: "Classic Cocktails", emoji: "🍸",
    sections: [{ items: [
      { name: "MOJITO", price: 599 }, { name: "PINA COLADA", price: 599 },
      { name: "COSMOPOLITAN", price: 599 }, { name: "BLOODY MARY", price: 599 },
      { name: "MARTINI", price: 599 }, { name: "SEX ON THE BEACH", price: 599 },
      { name: "MARGARITA", price: 599 }, { name: "SCREWDRIVER", price: 599 },
      { name: "GIMLET", price: 599 }, { name: "MIX VODKA SHOT", price: 599 },
      { name: "FLAMING RAINBOW SHOT", price: 599 }, { name: "KAMASUTRA SHOT", price: 599 },
    ]}],
  },
  {
    id: "signature-mocktails", category: "Signature Mocktails", emoji: "🍓",
    sections: [{ items: [
      { name: "BLUE MOJITO", desc: "Mint leaves, lemon chunks, mojito syrup, blue curaçao, ice cubes, soda", price: 299 },
      { name: "BLUE GREEN TEA", desc: "Blue curaçao syrup, lemon juice, ice cubes, topped with green tea", price: 299 },
      { name: "BLUE LEMONADE", desc: "Blue curaçao syrup, lemon juice, topped with soda", price: 299 },
      { name: "BLUE ENERGY DRINK", desc: "Lemon juice, blue curaçao syrup, topped with energy drink", price: 299 },
      { name: "BLUE HEAVEN", desc: "Pineapple juice, blue curaçao syrup, lemon juice, ice cubes", price: 299 },
      { name: "HONEY LIME APPLE SODA", desc: "Honey, lemon juice, apple syrup, soda", price: 299 },
      { name: "MIXED PUNCH SODA", desc: "Strawberry syrup, orange juice, lime juice, pineapple juice, soda", price: 299 },
      { name: "COLLEGE MOJITO", desc: "Orange juice, mint leaves, soda, lemon juice, strawberry crush, ice cubes", price: 299 },
      { name: "SEX ON THE BEACH", desc: "Orange juice, cranberry juice, peach syrup, lime juice, ice cubes", price: 299 },
      { name: "VIRGIN SANGRIA", desc: "Fresh seasonal fruits, orange juice, cranberry juice, lemon juice", price: 299 },
      { name: "FRUIT PUNCH", desc: "Mixed fruit juice, strawberry crush, fresh cream", price: 299 },
      { name: "VIRGIN MOJITO", desc: "Mint leaves, lemon chunks, mojito syrup, lemon juice, soda, sprite", price: 299 },
      { name: "THE VALTON", desc: "Rose syrup, lime juice, cranberry juice, soda", price: 299 },
      { name: "VIRGIN MARY", desc: "Tomato juice, Worcestershire sauce, Tabasco sauce, salt rim, ice cubes", price: 299 },
    ]}],
  },
  {
    id: "shakes", category: "Shakes", emoji: "🥤",
    sections: [{ items: [
      { name: "VANILLA SHAKE", price: 249 }, { name: "CHOCOLATE SHAKE", price: 249 },
      { name: "OREO SHAKE", price: 249 }, { name: "KITKAT SHAKE", price: 249 },
      { name: "MANGO SHAKE", price: 249 }, { name: "PINEAPPLE SHAKE", price: 249 },
      { name: "STRAWBERRY SHAKE", price: 249 }, { name: "COLD COFFEE", price: 249 },
      { name: "BAGHEERA SPECIAL SHAKE", price: 319 },
    ]}],
  },
  {
    id: "soft-beverages", category: "Soft Beverages", emoji: "🧊",
    sections: [{ items: [
      { name: "MINERAL WATER", price: "MRP" }, { name: "RED BULL", price: 399 },
      { name: "FRESH LIME SODA", price: 219 }, { name: "COKE PITCHER", price: 499 },
      { name: "COKE CAN", price: 149 }, { name: "COKE 750 ML BOTTLE", price: 169 },
      { name: "2 LITRE COKE", price: 399 },
    ]}],
  },
  {
    id: "smoothies", category: "Smoothies", emoji: "🍹",
    sections: [{ items: [
      { name: "PINEAPPLE SMOOTHIE", price: 299 }, { name: "MANGO SMOOTHIE", price: 299 },
      { name: "STRAWBERRY SMOOTHIE", price: 299 }, { name: "BANANA SMOOTHIE", price: 299 },
      { name: "BLACK CURRANT SMOOTHIE", price: 309 },
    ]}],
  },
];

export default function MenuPageClient() {
  const [activeCategory, setActiveCategory] = useState(menuData[0].id);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-160px 0px -75% 0px",
      threshold: 0,
    };
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          if (id) {
            setActiveCategory(id);
            const activeButton = scrollContainerRef.current?.querySelector(`[data-id="${id}"]`);
            if (activeButton && scrollContainerRef.current) {
              const container = scrollContainerRef.current;
              const scrollLeft = (activeButton as HTMLElement).offsetLeft - container.offsetWidth / 2 + (activeButton as HTMLElement).offsetWidth / 2;
              container.scrollTo({ left: scrollLeft, behavior: "smooth" });
            }
          }
        }
      });
    };
    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    Object.values(sectionRefs.current).forEach((section) => {
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const handleCategoryClick = (id: string) => {
    setActiveCategory(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 180;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
    }
  };

  return (
    <div className="pt-[64px] md:pt-[80px] pb-16 md:pb-24 min-h-screen select-none relative bg-parchment text-[#252525]">
      {/* ── STICKY CATEGORY NAV ── */}
      <nav className="fixed top-[64px] md:top-[80px] left-0 right-0 z-30 bg-[#F3EAD9]/95 backdrop-blur-md border-b border-[#4A0808]/12 py-2.5 md:py-3.5 shadow-[0_6px_20px_rgba(74,8,8,0.06)]">
        <div className="container px-4 relative z-10 mask-fade-edges">
          <div ref={scrollContainerRef} className="flex flex-row gap-2 md:gap-2.5 overflow-x-auto no-scrollbar scroll-smooth snap-x pb-0.5">
            {menuData.map((cat) => (
              <button
                key={cat.id}
                data-id={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`px-3.5 py-2 md:px-5 md:py-2.5 rounded-full text-[11px] md:text-xs font-bold uppercase tracking-wider transition-all flex-shrink-0 snap-start flex items-center gap-1.5 md:gap-2 border ${
                  activeCategory === cat.id
                    ? "bg-[#9A0500] text-white border-[#9A0500] shadow-[0_6px_16px_rgba(154,5,0,0.28)]"
                    : "bg-[#FAF5EB] text-[#252525]/75 border-[#4A0808]/12 hover:border-[#9A0500] hover:text-[#9A0500]"
                }`}
              >
                <span className="text-sm md:text-base">{cat.emoji}</span>
                <span>{cat.category}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ── MENU HEADER ── */}
      <div className="pt-24 md:pt-36 pb-4 md:pb-8 text-center relative z-10 container">
        <p className="font-serif italic text-xl md:text-2xl text-[#4A0808]/80 mb-2">
          Pet pooja &amp; chilled pours
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-[#252525] tracking-[-0.025em]">
          Kya Khaoge Aaj?
        </h1>
        <p className="text-[#252525]/70 text-sm md:text-base mt-3 max-w-md mx-auto">
          From crispy starters and loaded platters to shakes &amp; mocktails — sab kuch fresh aur full-on flavourful.
        </p>
      </div>

      {/* Signature Wavy Dark Burgundy Real Food Strip */}
      <div className="mt-6 md:mt-10">
        <BurgundyWaveSection>
          <div className="container max-w-6xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
              <div>
                <span className="inline-block -rotate-2 bg-white text-[#9A0500] font-bold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                  Real Kitchen Shots
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-[-0.02em]">
                  Straight From The Table.
                </h2>
              </div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#F3EAD9]/70">
                No stock photos • 100% Bagheera
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {[
                { img: pizzaRealImg, name: "Paneer Tikka Pizza" },
                { img: crispyMacroImg, name: "Crispy Chilli Starter" },
                { img: malaiPlatterImg, name: "Malai Platter" },
                { img: platterComboImg, name: "Starter Combo" },
              ].map((dish) => (
                <div
                  key={dish.name}
                  className="relative h-44 sm:h-52 rounded-2xl overflow-hidden border border-white/15 group"
                >
                  <Image
                    src={dish.img}
                    alt={dish.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="font-display text-xs sm:text-sm font-bold text-white">
                      {dish.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </BurgundyWaveSection>
      </div>

      <div className="relative mt-8 md:mt-12 z-10">
        <main className="w-full space-y-12 md:space-y-16">
          {menuData.map((cat, catIdx) => {
            const isBurgundy = catIdx % 3 === 2;
            const innerContent = (
              <div
                id={cat.id}
                ref={(el) => { sectionRefs.current[cat.id] = el; }}
                className="container space-y-5 md:space-y-7 scroll-mt-[180px]"
              >
                <div className={`flex items-center gap-3 md:gap-4 border-l-4 pl-4 md:pl-5 ${isBurgundy ? "border-[#C9A24B]" : "border-[#9A0500]"}`}>
                  <span className="text-2xl md:text-3xl">{cat.emoji}</span>
                  <h2 className={`text-2xl md:text-4xl font-display font-bold tracking-[-0.02em] ${isBurgundy ? "text-white" : "text-[#252525]"}`}>{cat.category}</h2>
                </div>

                {cat.sections && cat.sections.map((section, sIdx) => (
                  <div
                    key={sIdx}
                    className={`p-5 md:p-10 rounded-2xl md:rounded-3xl border relative ${
                      isBurgundy
                        ? "bg-[#380606] border-[#F3EAD9]/15 shadow-[0_14px_36px_rgba(0,0,0,0.28)]"
                        : "bg-[#FAF5EB] border-[#4A0808]/12 shadow-[0_12px_32px_rgba(74,8,8,0.06)]"
                    }`}
                  >
                    {section.title && (
                      <h3 className={`text-[11px] font-bold uppercase tracking-widest mb-6 flex items-center gap-2.5 ${
                        isBurgundy
                          ? "text-[#C9A24B]"
                          : section.title.toLowerCase().includes("non-veg")
                          ? "text-[#9A0500]"
                          : section.title.toLowerCase().includes("veg")
                          ? "text-emerald-700"
                          : "text-[#4A0808]"
                      }`}>
                        <span className={`w-2.5 h-2.5 rounded-full ${
                          isBurgundy
                            ? "bg-[#C9A24B]"
                            : section.title.toLowerCase().includes("non-veg")
                            ? "bg-[#9A0500]"
                            : section.title.toLowerCase().includes("veg")
                            ? "bg-emerald-600"
                            : "bg-[#4A0808]"
                        }`} /> {section.title} Selection
                      </h3>
                    )}

                    {cat.columns && cat.columns.length > 0 ? (
                      <div className="w-full">
                        <div className={`flex justify-between border-b pb-3 mb-4 ${isBurgundy ? "border-[#F3EAD9]/20" : "border-[#4A0808]/20"}`}>
                          <div className={`flex-[2] font-bold tracking-wider text-xs md:text-sm uppercase ${isBurgundy ? "text-[#F3EAD9]" : "text-[#252525]"}`}>Item</div>
                          <div className="flex-[3] flex justify-end gap-2 md:gap-8">
                            {cat.columns.map((col, i) => (
                              <div key={i} className={`w-14 md:w-24 text-right font-bold tracking-wider text-[11px] md:text-sm uppercase ${isBurgundy ? "text-[#C9A24B]" : "text-[#9A0500]"}`}>{col}</div>
                            ))}
                          </div>
                        </div>
                        <div className="flex flex-col gap-3.5 md:gap-4">
                          {section.items.map((item, i) => (
                            <div key={i} className={`flex justify-between items-center border-b pb-3 md:pb-4 group transition-colors ${isBurgundy ? "border-[#F3EAD9]/12 text-white hover:border-[#C9A24B]/50" : "border-[#4A0808]/10 text-[#252525] hover:border-[#9A0500]/40"}`}>
                              <div className="flex-[2] pr-2 md:pr-4">
                                <h4 className={`font-bold text-xs md:text-base transition-colors ${isBurgundy ? "text-white group-hover:text-[#C9A24B]" : "text-[#252525] group-hover:text-[#9A0500]"}`}>{item.name}</h4>
                                {item.desc && <p className={`text-[11px] md:text-xs mt-1 leading-relaxed ${isBurgundy ? "text-[#F3EAD9]/70" : "text-[#252525]/60"}`}>{item.desc}</p>}
                              </div>
                              <div className="flex-[3] flex justify-end gap-1 md:gap-8">
                                {item.prices?.map((price, pi) => (
                                  <div key={pi} className={`w-14 md:w-24 text-right font-bold text-xs md:text-base tabular-nums ${isBurgundy ? "text-[#C9A24B]" : "text-[#4A0808]"}`}>
                                    {price === "-" ? "-" : (typeof price === "number" ? `₹${price}` : price)}
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5 md:gap-y-7">
                        {section.items.map((item, i) => (
                          <div key={i} className={`flex justify-between items-start border-b pb-4 group transition-colors ${isBurgundy ? "border-[#F3EAD9]/12 text-white hover:border-[#C9A24B]/50" : "border-[#4A0808]/10 text-[#252525] hover:border-[#9A0500]/40"}`}>
                            <div className="flex-[3] pr-4">
                              <h4 className={`font-bold text-xs md:text-base transition-colors ${isBurgundy ? "text-white group-hover:text-[#C9A24B]" : "text-[#252525] group-hover:text-[#9A0500]"}`}>{item.name}</h4>
                              {item.desc && <p className={`text-[11px] md:text-xs mt-1.5 leading-relaxed ${isBurgundy ? "text-[#F3EAD9]/70" : "text-[#252525]/60"}`}>{item.desc}</p>}
                            </div>
                            <span className={`font-bold px-2.5 py-1 rounded-lg text-xs md:text-sm tabular-nums flex-shrink-0 border ${
                              isBurgundy
                                ? "text-white bg-[#4A0808] border-[#C9A24B]/40"
                                : "text-[#4A0808] bg-[#F3EAD9] border-[#4A0808]/15"
                            }`}>
                              {item.price === "MRP" ? "MRP" : `₹${item.price}`}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            );

            return isBurgundy ? (
              <BurgundyWaveSection key={cat.id} className="py-10 md:py-14">
                {innerContent}
              </BurgundyWaveSection>
            ) : (
              <div key={cat.id}>{innerContent}</div>
            );
          })}
        </main>
      </div>
    </div>
  );
}
