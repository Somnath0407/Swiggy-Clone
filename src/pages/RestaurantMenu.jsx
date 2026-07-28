import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Link } from "react-router";
import MenuCard from "../components/MenuCard";

export default function RestaurantMenu() {
  let { id } = useParams();

  const [RestData, setRestData] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const swiggyAPI = `https://cors-anywhere.herokuapp.com/https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.7040592&lng=77.10249019999999&restaurantId=${id}`;
      const response = await fetch(swiggyAPI);
      const data = await response.json();
      const tempData =
        data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards;
      const filterData = tempData.filter((items) => "title" in items?.card?.card);
      setRestData(filterData);
    }

    fetchData();
  }, []);

  return (
    <div>
      <div className="w-[80%] mx-auto mt-20 mb-20">
        <Link to={`/city/delhi/${id}/search`}>
          <p className="w-full text-2xl text-center py-4 rounded-3xl bg-gray-200">
            Search for Dishes
          </p>
        </Link>
      </div>
      <div className="w-[80%] mx-auto mt-12 flex space-x-4 mb-4">
        <button
          className={`rounded-2xl ${
            selected === "Veg"
              ? "bg-green-600 text-white px-4 py-2"
              : "bg-gray-200 px-4 py-2 rounded"
          }`}
          onClick={() => setSelected(selected === "Veg" ? null : "Veg")}
        >
          Veg
        </button>
        <button
          className={`rounded-2xl ${
            selected === "Non-Veg"
              ? "bg-red-600 text-white px-4 py-2"
              : "bg-gray-200 px-4 py-2 rounded"
          }`}
          onClick={() => setSelected(selected === "Non-Veg" ? null : "Non-Veg")}
        >
          Non-Veg
        </button>
      </div>
      <div className="w-[80%] mx-auto mt-12 space-y-6 pb-10">
        {RestData.map((menuItems) => (
          <MenuCard
            key={menuItems?.card?.card?.title}
            menuItems={menuItems?.card?.card}
            foodselected={selected}
          />
        ))}
      </div>
    </div>
  );
}
