import { useEffect, useState } from "react";
import RestCard from "../components/RestCard";
import Shimmer from "../components/Shimmer";

export default function Restaurant() {
  const [RestData, setRestData] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const swiggyAPI =
        "https://cors-anywhere.herokuapp.com/https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
      const response = await fetch(swiggyAPI);
      const data = await response.json();
      setRestData(
        data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants
      );
    }

    fetchData();
  }, []);

  if (RestData.length === 0) {
    return <Shimmer />;
  }

  return (
    <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
      <h1 className="w-full text-4xl font-bold mb-8">
        Restaurants with online food delivery in Delhi
      </h1>
      {RestData.map((restInfo) => (
        <RestCard key={restInfo.info.id} restInfo={restInfo} />
      ))}
    </div>
  );
}
