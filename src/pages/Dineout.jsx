import { useState, useMemo } from "react";
import { dineoutRestaurants } from "../utils/DineData";

const CDN = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/";
const DINEOUT_CDN = "https://media-assets.swiggy.com/swiggy/image/upload/";

const FILTERS = [
  { label: "Book a table", key: "book" },
  { label: "Within 5km", key: "near" },
  { label: "Rating 4+", key: "rated" },
  { label: "Pure Veg", key: "veg" },
  { label: "Serves Alcohol", key: "alcohol" },
];

function parseCost(str = "") {
  const match = str.match(/[\d,]+/);
  return match ? parseInt(match[0].replace(/,/g, ""), 10) : Infinity;
}

function RestaurantCard({ r }) {
  const img = r?.info?.mediaFiles?.[0]?.url;
  const offer = r?.info?.offerInfoV2?.otherOffers?.offers?.[0];
  const rating = parseFloat(r?.info?.rating?.value || 0);

  return (
    <a
      href={r?.cta?.link || "#"}
      target="_blank"
      rel="noreferrer"
      className="group block bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden rounded-t-2xl">
        <img
          src={img ? DINEOUT_CDN + img : ""}
          alt={r?.info?.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.parentElement.style.backgroundColor = "#f0f0f5";
            e.target.style.display = "none";
          }}
        />
        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* Offer badge */}
        {offer && (
          <div className="absolute bottom-3 left-3 right-3 bg-white/95 rounded-xl px-3 py-1.5 flex items-center gap-2">
            <span className="text-[#FF5200] text-xs font-extrabold">🏷</span>
            <span className="text-[#FF5200] text-xs font-bold truncate">{offer.header}</span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-[#3d4152] text-base leading-tight truncate">
            {r?.info?.name}
          </h3>
          {/* Rating */}
          <span className="shrink-0 flex items-center gap-1 bg-[#3d9b6d] text-white text-xs font-bold px-2 py-0.5 rounded-lg">
            ⭐ {rating.toFixed(1)}
          </span>
        </div>

        <p className="text-[#686b78] text-xs truncate mb-1">
          {r?.info?.cuisines?.slice(0, 3).join(" · ")}
        </p>
        <p className="text-[#686b78] text-xs">
          {r?.info?.locality}
          {r?.info?.locationInfo?.distanceString ? ` · ${r.info.locationInfo.distanceString}` : ""}
        </p>
        <p className="text-[#3d4152] text-xs font-semibold mt-2">
          {r?.info?.costForTwo}
        </p>

        {/* Highlights */}
        {r?.info?.highlights?.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {r.info.highlights.slice(0, 2).map((h) => (
              <span key={h} className="text-[10px] text-[#686b78] bg-[#f0f0f5] px-2 py-0.5 rounded-full">
                {h}
              </span>
            ))}
          </div>
        )}
      </div>
    </a>
  );
}

export default function Dineout() {
  const [active, setActive] = useState(new Set());

  const toggle = (key) =>
    setActive((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });

  const filtered = useMemo(() => {
    let list = dineoutRestaurants;
    if (active.has("rated"))
      list = list.filter((r) => parseFloat(r?.info?.rating?.value) >= 4.0);
    if (active.has("alcohol"))
      list = list.filter((r) => r?.info?.highlights?.includes("Alcohol served"));
    if (active.has("near"))
      list = list.filter((r) => {
        const d = parseFloat(r?.info?.locationInfo?.distanceString);
        return !isNaN(d) && d <= 5;
      });
    return list;
  }, [active]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f0f0f5" }}>

      <div className="max-w-7xl mx-auto px-6 py-6">

        {/* ── DARK CINEMATIC HERO BANNER ── */}
        <div
          className="relative rounded-3xl overflow-hidden mb-6"
          style={{ height: "320px" }}
        >
          {/* Dark background image */}
          <img
            src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/dineout/rx-card/OFFER.png"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-0"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)",
            }}
          />

          {/* Decorative table image */}
          <div
            className="absolute right-24 top-0 bottom-0 flex items-center"
            style={{ width: "400px" }}
          >
            <div
              className="w-72 h-72 rounded-full opacity-90"
              style={{
                background: "radial-gradient(circle, #e07b39 0%, #c0632a 60%, transparent 100%)",
              }}
            />
          </div>

          {/* Text */}
          <div className="absolute inset-0 flex flex-col justify-center px-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <img src="/swiggy-icon.svg" alt="" className="w-6 h-6 brightness-0 invert" />
              </div>
              <span className="text-white font-bold text-base">Dineout</span>
            </div>
            <h1 className="text-white font-extrabold text-4xl leading-snug max-w-md">
              Explore Top Dining Out<br />Restaurants in Delhi
            </h1>
          </div>
        </div>

        {/* ── FILTER CHIPS ── */}
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          <button className="flex items-center gap-2 border border-gray-300 bg-white text-[#3d4152] text-sm font-semibold px-4 py-2 rounded-full hover:border-[#FF5200] transition-colors">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M7 12h10M11 18h2" strokeLinecap="round" />
            </svg>
            Filter
          </button>
          <button className="flex items-center gap-2 border border-gray-300 bg-white text-[#3d4152] text-sm font-semibold px-4 py-2 rounded-full hover:border-[#FF5200] transition-colors">
            Sort By <span className="text-xs">▾</span>
          </button>
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => toggle(f.key)}
              className={`border text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200 ${
                active.has(f.key)
                  ? "bg-[#3d4152] text-white border-[#3d4152]"
                  : "bg-white text-[#3d4152] border-gray-300 hover:border-[#3d4152]"
              }`}
            >
              {f.label}
            </button>
          ))}
          <span className="ml-auto text-sm text-[#686b78]">
            {filtered.length} restaurants
          </span>
        </div>

        {/* ── RESTAURANT GRID ── */}
        {filtered.length === 0 ? (
          <div className="text-center text-[#686b78] py-20 text-base">
            No restaurants match the selected filters
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 pb-16">
            {filtered.map((r) => (
              <RestaurantCard key={r?.info?.id} r={r} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
