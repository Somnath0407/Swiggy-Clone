import { useState, useEffect } from "react";
import { useParams } from "react-router";

export default function Searchfood() {
  const { id } = useParams();
  const [food, setFood] = useState("");
  const [RestData, setRestData] = useState([]);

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
    <div className="w-full text-center mt-20 text-3xl font-bold">
      <input
        type="text"
        placeholder="Search for Dishes"
        onChange={(e) => setFood(e.target.value)}
        className="border-2 border-gray-400 rounded-2xl px-4 py-2 w-[40%]"
      />
    </div>
  );
}
