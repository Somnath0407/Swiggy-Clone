import { useSelector } from "react-redux";
import { Link } from "react-router";

export default function RestHeader() {
  const counter = useSelector((state) => state.cart.count);

  return (
    <header className="w-full bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="w-[80%] mx-auto py-3 px-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center select-none">
          <img
            src="/swiggy-icon.svg"
            alt="Swiggy"
            className="h-9 w-auto"
          />
        </Link>

        {/* Cart Button */}
        <Link to="/Checkout">
          <div className="flex items-center gap-2 bg-[#ff5200] hover:bg-orange-600 transition-colors duration-200 text-white font-bold text-base px-5 py-2.5 rounded-lg shadow-md">
            {/* Cart SVG icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.6 8h13.2M7 13L5.4 5M10 21a1 1 0 100-2 1 1 0 000 2zm7 0a1 1 0 100-2 1 1 0 000 2z"
              />
            </svg>
            <span>Cart</span>
            {/* Count badge */}
            <span className="bg-white text-[#ff5200] text-xs font-extrabold w-5 h-5 flex items-center justify-center rounded-full">
              {counter}
            </span>
          </div>
        </Link>

      </div>
    </header>
  );
}
