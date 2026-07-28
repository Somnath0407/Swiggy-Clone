import RestInfo from "./RestInfo";
import { useState } from "react";

export default function MenuCard({ menuItems, foodselected }) {
  const [isopen, setIsopen] = useState(true);

  if ("categories" in menuItems) {
    return (
      <div className="w-full">
        <p className="text-3xl font-bold">{menuItems.title}</p>
        <div className="flex flex-wrap">
          {menuItems?.categories?.map((items) => (
            <MenuCard
              key={items?.title}
              menuItems={items}
              foodselected={foodselected}
            />
          ))}
        </div>
      </div>
    );
  }

  if (!isopen) {
    return (
      <div className="w-full">
        <div className="flex justify-between w-full">
          <p className="text-2xl font-bold mb-4">{menuItems.title}</p>
          <button
            className="text-3xl font-bold mr-20"
            onClick={() => setIsopen(!isopen)}
          >
            {isopen ? "^" : "˅"}
          </button>
        </div>
        <div className="h-3 bg-gray-200 mt-2 mb-2"></div>
      </div>
    );
  }

  if (foodselected === "Veg") {
    return (
      <div className="w-full">
        <div className="flex justify-between w-full">
          <p className="text-2xl font-bold mb-4">{menuItems.title}</p>
          <button
            className="text-3xl font-bold mr-20"
            onClick={() => setIsopen(!isopen)}
          >
            {isopen ? "^" : "˅"}
          </button>
        </div>
        <div>
          {menuItems?.itemCards
            ?.filter((food) => "isVeg" in food?.card?.info)
            .map((items) => (
              <RestInfo key={items?.card?.info?.id} restData={items?.card?.info} />
            ))}
        </div>
        <div className="h-3 bg-gray-200 mt-2 mb-2"></div>
      </div>
    );
  }

  if (foodselected === "Non-Veg") {
    return (
      <div className="w-full">
        <div className="flex justify-between w-full">
          <p className="text-2xl font-bold mb-4">{menuItems.title}</p>
          <button
            className="text-3xl font-bold mr-20"
            onClick={() => setIsopen(!isopen)}
          >
            {isopen ? "^" : "˅"}
          </button>
        </div>
        <div>
          {menuItems?.itemCards
            ?.filter((food) => !("isVeg" in food?.card?.info))
            .map((items) => (
              <RestInfo key={items?.card?.info?.id} restData={items?.card?.info} />
            ))}
        </div>
        <div className="h-3 bg-gray-200 mt-2 mb-2"></div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex justify-between w-full">
        <p className="text-2xl font-bold mb-4">{menuItems.title}</p>
        <button
          className="text-3xl font-bold mr-20"
          onClick={() => setIsopen(!isopen)}
        >
          {isopen ? "^" : "˅"}
        </button>
      </div>
      <div>
        {menuItems?.itemCards?.map((items) => (
          <RestInfo key={items?.card?.info?.id} restData={items?.card?.info} />
        ))}
      </div>
      <div className="h-3 bg-gray-200 mt-2 mb-2"></div>
    </div>
  );
}
