import { useSelector, useDispatch } from "react-redux";
import { IncrementItem, DecrementItem } from "../store/cartSlice";

export default function Checkout() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  return (
    <div className="w-[80%] mx-auto py-10">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">🛒 Checkout</h1>

      <div className="space-y-6">
        {items.map((item) => {
          // ---------- Image fallback ----------
          const img =
            item.image ||
            item.imageId ||
            item.cloudinaryImageId ||
            item.img ||
            item.photo;

          // ---------- Price fallback ----------
          const price =
            ((item.price ?? item.defaultPrice ?? item.finalPrice ?? 0) / 100) ||
            item.price ||
            0;

          return (
            <div
              key={item.id}
              className="flex items-center justify-between bg-white rounded-2xl shadow-lg p-4 border"
            >
              {/* Image */}
              <img
                src={
                  img
                    ? `https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300/${img}`
                    : "https://via.placeholder.com/150"
                }
                alt={item.name}
                className="w-24 h-24 rounded-xl object-cover"
              />

              {/* Item Details */}
              <div className="flex-1 px-6">
                <h2 className="text-2xl font-semibold">{item.name}</h2>
                <p className="text-lg text-gray-600">₹ {price}</p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => dispatch(DecrementItem(item))}
                  className="px-3 py-1 text-2xl bg-gray-200 rounded-full hover:bg-gray-300"
                >
                  −
                </button>
                <span className="text-2xl font-bold">{item.quantity}</span>
                <button
                  onClick={() => dispatch(IncrementItem(item))}
                  className="px-3 py-1 text-2xl bg-orange-500 text-white rounded-full hover:bg-orange-600"
                >
                  +
                </button>
              </div>

              {/* Line Total */}
              <div className="text-2xl font-semibold w-32 text-right">
                ₹ {(price * item.quantity).toFixed(2)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Order Summary */}
      <div className="mt-10 bg-gray-100 rounded-2xl p-6 shadow-inner">
        <h2 className="text-3xl font-bold mb-3">Order Summary</h2>

        <div className="flex justify-between text-2xl font-semibold">
          <span>Total Items</span>
          <span>{items.reduce((n, i) => n + i.quantity, 0)}</span>
        </div>

        <div className="flex justify-between text-2xl font-semibold mt-2">
          <span>Total Price</span>
          <span>
            ₹{" "}
            {items
              .reduce((sum, i) => {
                const price =
                  ((i.price ?? i.defaultPrice ?? 0) / 100) || i.price || 0;
                return sum + price * i.quantity;
              }, 0)
              .toFixed(2)}
          </span>
        </div>

        <button className="mt-6 w-full py-3 text-2xl font-bold bg-green-600 text-white rounded-xl hover:bg-green-700">
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}
