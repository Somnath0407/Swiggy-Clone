import { Link } from "react-router";

export default function RestCard({ restInfo }) {
  const { name, avgRating, cloudinaryImageId, sla, cuisines, areaName, costForTwo } =
    restInfo.info;

  return (
    <Link to={"/city/delhi/" + restInfo?.info?.id}>
      <div className="max-w-[280px] mb-2 transform transition duration-200 hover:scale-95">
        <img
          className="w-70 h-45 object-cover rounded-2xl"
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/" +
            restInfo.info.cloudinaryImageId
          }
        />
        <div className="w-[95%] mx-auto mt-3">
          <div className="font-bold text-xl">{restInfo?.info?.name}</div>
          <div className="flex gap-2 items-center">
            <span className="w-5 h-5 flex items-center justify-center bg-green-600 rounded-full text-white text-xs">
              ★
            </span>
            <span>{avgRating}</span>
            <span className="text-gray-700">{sla?.slaString}</span>
          </div>
          <div className="text-gray-500 text-xl mt-1 truncate">
            {restInfo?.info?.cuisines?.join(", ")}
          </div>
          <div className="flex justify-between text-gray-500 text-sm mt-1">
            <span className="truncate max-w-[60%]">{areaName}</span>
            <span className="font-medium">{costForTwo}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
