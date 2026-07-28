import { useState } from "react";
import { addItems, IncrementItem, DecrementItem } from "../store/cartSlice";
import { useDispatch, useSelector } from "react-redux";

export default function RestInfo({ restData }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const element = items.find((item) => item.id === restData.id);
  const count = element ? element.quantity : 0;

  function handleAddItem() {
    dispatch(addItems(restData));
  }
  function handleIncrement() {
    dispatch(IncrementItem(restData));
  }
  function handleDecrement() {
    dispatch(DecrementItem(restData));
  }

  return (
    <div className="flex w-full justify-between p-4 border rounded-xl shadow-sm hover:shadow-md transition-all duration-200 cursor-default">
      <div className="w-[70%] space-y-1">
        <p className="text-2xl text-gray-800 font-semibold">{restData?.name}</p>

        <p className="text-gray-700 text-xl font-medium">
          {"₹" +
            ("defaultPrice" in restData
              ? restData?.defaultPrice / 100
              : restData?.price / 100)}
        </p>

        <p className="text-sm text-gray-600">
          ⭐ {restData?.ratings?.aggregatedRating?.rating}{" "}
          <span className="text-gray-500">
            ({restData?.ratings?.aggregatedRating?.ratingCountV2})
          </span>
        </p>

        <p className="text-gray-500 text-sm">{restData?.description}</p>
      </div>

      <div className="w-[20%] relative h-42">
        <img
          className="w-full h-36 object-cover rounded-lg"
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/" +
            restData.imageId
          }
        />
        {count === 0 ? (
          <button
            className="absolute bottom-2 left-1/4 bg-white text-green-600 font-bold px-3 py-1 rounded-md shadow hover:bg-green-100 transition"
            onClick={() => handleAddItem()}
          >
            ADD +
          </button>
        ) : (
          <div className="absolute bottom-2 left-1/4 bg-white text-green-600 font-bold px-3 py-1 rounded-md shadow hover:bg-green-100 transition flex items-center space-x-4">
            <button onClick={() => handleDecrement()}>-</button>
            <span>{count}</span>
            <button onClick={() => handleIncrement()}>+</button>
          </div>
        )}
      </div>
    </div>
  );
}
