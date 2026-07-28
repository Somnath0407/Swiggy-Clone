import { useState } from "react";
import { GrocerGridCard } from "../utils/Grocery";

const CDN = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/";

/* ── Instamart promo banners ─────────────────────────────────────────── */
const BANNERS = [
  {
    bg: "#1565d8",
    title: "Ice Cream Store",
    sub: "From classics to gourmet, pick your favourite delight",
    img: CDN + "NI_CATALOG/IMAGES/CIW/2024/4/2/9314636d-dcb2-468b-bdad-9170f4133e14_00e24371-61a6-4ab5-98e9-552bb94d2557",
    link: "https://www.swiggy.com/instamart/category-listing?categoryName=Sweet+Tooth",
  },
  {
    bg: "#1a5c2a",
    title: "New Arrival in Fresh Fruits",
    sub: "Handpicked from the season's best",
    img: CDN + "NI_CATALOG/IMAGES/CIW/2024/4/22/85df9d8f-175f-4e3a-8945-468bf6317eee_eb9bf247-f2d1-413d-9cf5-48bc870b222f",
    link: "https://www.swiggy.com/instamart/category-listing?categoryName=Fresh+Fruits",
  },
  {
    bg: "#0e5e6f",
    title: "Sip, Chill & Repeat",
    sub: "Beat the heat with refreshing cold drinks",
    img: CDN + "NI_CATALOG/IMAGES/CIW/2024/4/2/9314636d-dcb2-468b-bdad-9170f4133e14_00e24371-61a6-4ab5-98e9-552bb94d2557",
    link: "https://www.swiggy.com/instamart/category-listing?categoryName=Cold+Drinks+and+Juices",
  },
];

/* ── Category groupings ──────────────────────────────────────────────── */
const GROUPS = [
  {
    label: "Fresh items",
    ids: ["64a7a4ef02878f0001e7e0be", "5f2c18a68ac42c7d7c3efee2", "5f2c18a68ac42c7d7c3efeeb", "5fa649c88ac42c7d7c3fa537"],
  },
  {
    label: "Grocery & Kitchen",
    ids: ["618926e2b6244b11ebb4efd0", "61892f82b6244b11ebb4efd9", "64a7c4e45e365e0001d10d54", "639c65291555a809f1267d10"],
  },
  {
    label: "Snacks & Drinks",
    ids: ["5f2c18a68ac42c7d7c3eff13", "5f2c18a68ac42c7d7c3eff19", "627381b740a2340975ce565d", "6166723cf909db209da87988"],
  },
  {
    label: "Household & Personal Care",
    ids: ["639c29f84a232c09b5746701", "618a0138b6244b11ebb4efe7", "639c4c0dbab88e09e85bebac", "639c5ee31555a809f1267d05"],
  },
];

function CategoryCard({ item }) {
  return (
    <a
      href={item.action.link}
      target="_blank"
      rel="noreferrer"
      className="group flex flex-col items-center gap-3 cursor-pointer"
    >
      <div className="w-36 h-36 rounded-2xl overflow-hidden bg-[#e8f0fe] flex items-center justify-center group-hover:scale-105 transition-transform duration-200 shadow-sm">
        <img
          src={CDN + item.imageId}
          alt={item.description}
          className="w-full h-full object-cover"
        />
      </div>
      <p className="text-center text-sm font-semibold text-[#3d4152] leading-snug max-w-[120px]">
        {item.action.text}
      </p>
    </a>
  );
}

export default function Instamart() {
  const [search, setSearch] = useState("");
  const byId = Object.fromEntries(GrocerGridCard.map((g) => [g.id, g]));

  const searchResults = search.trim()
    ? GrocerGridCard.filter((g) =>
        g.action.text.toLowerCase().includes(search.toLowerCase())
      )
    : null;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f0f0f5" }}>

      {/* ── INSTAMART SUB-HEADER ── */}
      <div className="bg-white border-b border-gray-200 sticky top-[60px] z-40">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 bg-[#FF5200] rounded-xl flex items-center justify-center">
              <img
                src="/swiggy-icon.svg"
                alt="Instamart"
                className="w-7 h-7 brightness-0 invert"
              />
            </div>
            <div className="leading-none">
              <p className="text-[#FF5200] font-extrabold text-base leading-tight">insta</p>
              <p className="text-[#FF5200] font-extrabold text-base leading-tight">mart</p>
            </div>
          </div>

          {/* Delivery info */}
          <div className="border-l border-gray-200 pl-6 shrink-0">
            <p className="text-[#FF5200] font-bold text-sm flex items-center gap-1">
              <span>⚡</span> 10 Mins Delivery to
            </p>
            <p className="text-[#3d4152] text-sm font-semibold flex items-center gap-1 cursor-pointer hover:text-[#FF5200]">
              Select Your Location
              <span className="text-xs">▾</span>
            </p>
          </div>

          {/* Search */}
          <div className="flex-1 mx-4">
            <div className="flex items-center bg-[#f0f0f5] rounded-xl px-4 py-2.5 gap-3">
              <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
              <input
                type="text"
                placeholder='Search for "Fruits"'
                className="flex-1 bg-transparent text-sm outline-none text-[#3d4152] placeholder-gray-400"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 shrink-0">
            <button className="flex items-center gap-2 text-sm font-semibold text-[#3d4152] hover:text-[#FF5200] transition-colors">
              <span className="text-lg">👤</span> Sign in
            </button>
            <button className="flex items-center gap-2 border border-gray-300 text-sm font-semibold text-[#3d4152] px-4 py-2 rounded-xl hover:border-[#FF5200] hover:text-[#FF5200] transition-colors">
              <span className="text-lg">🛒</span> My Cart
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">

        {/* ── SEARCH RESULTS ── */}
        {searchResults ? (
          <div>
            <h2 className="text-lg font-bold text-[#3d4152] mb-4">
              {searchResults.length} results for "{search}"
            </h2>
            {searchResults.length === 0 ? (
              <div className="text-center text-gray-400 py-20 text-base">
                No categories found. Try a different keyword.
              </div>
            ) : (
              <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-4">
                {searchResults.map((item) => (
                  <CategoryCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            {/* ── 3-BANNER CAROUSEL ── */}
            <div className="grid grid-cols-3 gap-4 mb-5">
              {BANNERS.map((b, i) => (
                <a
                  key={i}
                  href={b.link}
                  target="_blank"
                  rel="noreferrer"
                  className="relative rounded-2xl overflow-hidden h-52 flex flex-col justify-end p-5 cursor-pointer hover:opacity-95 transition-opacity"
                  style={{ backgroundColor: b.bg }}
                >
                  <img
                    src={b.img}
                    alt={b.title}
                    className="absolute right-3 top-3 h-36 w-36 object-contain"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                  <div className="relative z-10">
                    <h3 className="text-white font-extrabold text-xl leading-snug mb-1">
                      {b.title}
                    </h3>
                    <p className="text-white/80 text-xs mb-3">{b.sub}</p>
                    <button className="bg-[#FF5200] text-white text-xs font-bold px-4 py-2 rounded-full">
                      SHOP NOW
                    </button>
                  </div>
                </a>
              ))}
            </div>

            {/* ── WIDE PROMO BANNER ── */}
            <div
              className="rounded-2xl mb-8 px-8 py-6 flex items-center justify-between overflow-hidden cursor-pointer hover:opacity-95 transition-opacity"
              style={{ backgroundColor: "#fff3e0" }}
            >
              <div>
                <p className="text-[#686b78] text-sm mb-1">Daily must-haves</p>
                <h3 className="text-[#3d4152] font-extrabold text-2xl max-w-xs leading-tight">
                  Fresh vegetables, Dairy & Eggs delivered fast
                </h3>
                <button
                  className="mt-4 bg-[#3d4152] text-white text-sm font-bold px-5 py-2.5 rounded-full flex items-center gap-2"
                >
                  Shop Now <span>→</span>
                </button>
              </div>
              <img
                src={CDN + "NI_CATALOG/IMAGES/CIW/2024/4/22/0a688af1-1bb4-4a55-8128-31fc79cc9ad0_6d0abb9a-daff-4fbe-a1c9-2dddb6ae6717"}
                alt="Fresh items"
                className="h-36 w-auto object-contain"
                onError={(e) => (e.target.style.display = "none")}
              />
            </div>

            {/* ── CATEGORY GROUPS ── */}
            {GROUPS.map((group) => {
              const items = group.ids.map((id) => byId[id]).filter(Boolean);
              return (
                <section key={group.label} className="mb-8">
                  <h2 className="text-lg font-bold text-[#3d4152] mb-4">
                    {group.label}
                  </h2>
                  <div className="grid grid-cols-4 gap-4">
                    {items.map((item) => (
                      <CategoryCard key={item.id} item={item} />
                    ))}
                  </div>
                </section>
              );
            })}

            {/* ── ALL CATEGORIES ── */}
            <section className="mb-8">
              <h2 className="text-lg font-bold text-[#3d4152] mb-4">
                All Categories
              </h2>
              <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-4">
                {GrocerGridCard.map((item) => (
                  <CategoryCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
