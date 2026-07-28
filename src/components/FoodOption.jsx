import { imageGridCards } from "../utils/fooddata";
import FoodCard from "./FoodCard";

export default function FoodOption() {
  return (
    <>
      <div className="w-[80%] container mx-auto flex flex-wrap mt-20 gap-3">
        {imageGridCards.map((fooddata) => (
          <FoodCard key={fooddata.id} fooddata={fooddata} />
        ))}
      </div>
    </>
  );
}
