export default function Shimmer() {
  const cards = Array(12).fill(null);

  return (
    <>
      <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
        {cards.map((_, i) => (
          <div key={i} className="w-[280px] mb-2 animate-pulse">
            <div className="w-70 h-45 rounded-xl bg-gray-300"></div>
            <div className="w-[95%] mx-auto mt-3">
              <div className="w-full h-6 bg-gray-300"></div>
              <div className="w-full h-6 bg-gray-300 mt-2"></div>
              <div className="w-full h-6 bg-gray-300 mt-2"></div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
