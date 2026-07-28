import { Link } from "react-router";

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: "📍",
    title: "Set pickup & drop location",
    desc: "Enter where to pick up and where to deliver. Genie finds the fastest route.",
  },
  {
    step: "02",
    icon: "🛵",
    title: "Genie picks it up",
    desc: "A nearby Swiggy delivery partner picks up your item within minutes.",
  },
  {
    step: "03",
    icon: "✅",
    title: "Delivered to you",
    desc: "Your item arrives at the drop location — fast, safe and trackable.",
  },
];

const USE_CASES = [
  { icon: "📄", title: "Send Documents", desc: "Contracts, certificates, legal papers" },
  { icon: "🍱", title: "Pick Up Food", desc: "From any restaurant, not just Swiggy" },
  { icon: "🎁", title: "Send a Gift", desc: "Surprise your loved ones instantly" },
  { icon: "💊", title: "Emergency Medicine", desc: "Critical medicines in minutes" },
  { icon: "🔑", title: "Drop Keys", desc: "Send important items to family or friends" },
  { icon: "🛍", title: "Shop & Deliver", desc: "Pick up anything you forgot" },
];

const FEATURES = [
  { icon: "⚡", title: "Super Fast", desc: "Average delivery in 30 minutes" },
  { icon: "📍", title: "Live Tracking", desc: "Track your Genie in real-time" },
  { icon: "🔒", title: "100% Safe", desc: "All partners are verified & trained" },
  { icon: "💰", title: "Affordable", desc: "Transparent pricing, no hidden fees" },
];

export default function Genie() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f0f0f5" }}>

      {/* ── HERO ── */}
      <div
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0d2137 0%, #1a3a5c 45%, #1e5799 100%)",
          minHeight: "420px",
        }}
      >
        {/* Decorative circles */}
        <div className="absolute right-0 top-0 w-96 h-96 rounded-full opacity-10 bg-white" style={{ transform: "translate(30%, -30%)" }} />
        <div className="absolute right-40 bottom-0 w-64 h-64 rounded-full opacity-5 bg-white" style={{ transform: "translateY(50%)" }} />

        <div className="max-w-7xl mx-auto px-6 py-16 flex items-center justify-between gap-12">
          <div className="flex-1 max-w-xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-4 py-2 rounded-full mb-6">
              <img src="/swiggy-icon.svg" alt="" className="w-5 h-5 brightness-0 invert opacity-80" />
              <span className="text-white/90 text-sm font-semibold">Swiggy Genie</span>
            </div>

            <h1 className="text-white font-extrabold text-5xl leading-tight mb-4">
              Pick up & drop<br />
              <span className="text-[#FF9800]">anything</span> across<br />
              the city
            </h1>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              Genie is your personal city errand runner. Food, documents, gifts — handled in a flash.
            </p>

            <div className="flex gap-4">
              <a
                href="https://play.google.com/store/apps/details?id=in.swiggy.android"
                target="_blank"
                rel="noreferrer"
                className="bg-[#FF5200] text-white font-bold px-7 py-3.5 rounded-xl shadow-lg hover:bg-orange-600 transition-colors text-base flex items-center gap-2"
              >
                📲 Download App
              </a>
              <button className="border-2 border-white/40 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/10 transition-colors text-base">
                Know More
              </button>
            </div>
          </div>

          {/* Genie mascot / illustration */}
          <div className="hidden lg:block shrink-0">
            <div
              className="w-64 h-64 rounded-3xl flex items-center justify-center text-8xl shadow-2xl"
              style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.15)" }}
            >
              🧞
            </div>
            <p className="text-white/60 text-center text-sm mt-3 font-semibold">Genie — at your service</p>
          </div>
        </div>
      </div>

      {/* ── FEATURES STRIP ── */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-sm -mt-6 relative z-10 grid grid-cols-4 divide-x divide-gray-100">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex items-center gap-4 px-6 py-5">
              <span className="text-3xl">{f.icon}</span>
              <div>
                <p className="font-bold text-[#3d4152] text-sm">{f.title}</p>
                <p className="text-[#686b78] text-xs">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <div className="max-w-7xl mx-auto px-6 mt-12">
        <h2 className="text-2xl font-extrabold text-[#3d4152] mb-2">How it works</h2>
        <p className="text-[#686b78] mb-8">Simple steps to send or receive anything</p>

        <div className="grid grid-cols-3 gap-6">
          {HOW_IT_WORKS.map((step, i) => (
            <div key={step.step} className="relative">
              {/* Connector line */}
              {i < HOW_IT_WORKS.length - 1 && (
                <div className="absolute top-8 left-[calc(50%+40px)] right-0 h-0.5 bg-gray-200 z-0" />
              )}
              <div className="bg-white rounded-2xl p-6 shadow-sm relative z-10 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-[#fff3e0] rounded-2xl flex items-center justify-center text-2xl mb-4">
                  {step.icon}
                </div>
                <span className="text-[#686b78] text-xs font-bold tracking-wider">STEP {step.step}</span>
                <h3 className="font-bold text-[#3d4152] text-base mt-1 mb-2">{step.title}</h3>
                <p className="text-[#686b78] text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── USE CASES ── */}
      <div className="max-w-7xl mx-auto px-6 mt-12">
        <h2 className="text-2xl font-extrabold text-[#3d4152] mb-2">What can Genie do?</h2>
        <p className="text-[#686b78] mb-8">From the everyday to the urgent</p>

        <div className="grid grid-cols-3 gap-4">
          {USE_CASES.map((uc) => (
            <div
              key={uc.title}
              className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200 cursor-default flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-[#fff3e0] rounded-xl flex items-center justify-center text-2xl shrink-0">
                {uc.icon}
              </div>
              <div>
                <p className="font-bold text-[#3d4152] text-sm">{uc.title}</p>
                <p className="text-[#686b78] text-xs mt-0.5">{uc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA BANNER ── */}
      <div className="max-w-7xl mx-auto px-6 mt-10 mb-16">
        <div
          className="rounded-2xl px-10 py-8 flex items-center justify-between"
          style={{ background: "linear-gradient(120deg, #0d2137 0%, #1e5799 100%)" }}
        >
          <div>
            <p className="text-white/70 text-sm font-semibold mb-1">Available on Swiggy App</p>
            <h3 className="text-white font-extrabold text-2xl mb-1">
              Genie is live in 30+ cities
            </h3>
            <p className="text-white/60 text-sm">Download the app and start using Genie today</p>
          </div>
          <div className="flex gap-3">
            <a
              href="https://play.google.com/store/apps/details?id=in.swiggy.android"
              target="_blank"
              rel="noreferrer"
              className="bg-white text-[#1a3a5c] font-bold px-6 py-3 rounded-xl text-sm hover:bg-gray-100 transition-colors"
            >
              📲 Google Play
            </a>
            <a
              href="https://apps.apple.com/in/app/swiggy-food-grocery-delivery/id989540920"
              target="_blank"
              rel="noreferrer"
              className="border-2 border-white text-white font-bold px-6 py-3 rounded-xl text-sm hover:bg-white/10 transition-colors"
            >
               App Store
            </a>
          </div>
        </div>
      </div>

    </div>
  );
}
