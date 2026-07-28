export default function DineCard({ RestData }) {
  return (
    <div className="max-w-sm flex-none">
      <a target="_blank" href={RestData?.cta?.link}>
        <div className="relative">
          <img
            className="w-80 h-[200px] object-cover rounded-md"
            src={
              "https://media-assets.swiggy.com/swiggy/image/upload/" +
              RestData?.info?.mediaFiles?.[0]?.url
            }
            alt=""
          />

          {/* Gradient */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/80 to-transparent rounded-b-md"></div>

          {/* Name */}
          <p className="absolute bottom-2 left-2 z-10 text-xl text-white font-semibold">
            {RestData?.info?.name}
          </p>

          {/* Rating */}
          <p className="absolute bottom-2 right-2 z-10 text-sm text-white font-semibold bg-green-600 px-2 py-1 rounded">
            ⭐ {RestData?.info?.rating?.value}
          </p>
        </div>

        {/* DETAILS */}
        <div className="bg-white rounded-b-md p-3 shadow-md">
          <p className="text-sm text-gray-500">
            {RestData?.info?.cuisines?.join(" · ")}
          </p>

          <p className="text-sm text-gray-500">
            {RestData?.info?.locality},{" "}
            {RestData?.info?.locationInfo?.city?.name} ·{" "}
            {RestData?.info?.locationInfo?.distanceString}
          </p>

          <p className="text-sm font-medium mt-1">{RestData?.info?.costForTwo}</p>

          {/* PRE-BOOKING OFFER */}
          {RestData?.info?.offerInfoV3?.vendorOffer && (
            <div className="mt-2 bg-green-600 text-white text-sm px-3 py-2 rounded-md flex justify-between">
              <span>
                {RestData.info.offerInfoV3.vendorOffer.title}{" "}
                {RestData.info.offerInfoV3.vendorOffer.subtitle}
              </span>
              <span>{RestData.info.offerInfoV3.vendorOffer.subtext}</span>
            </div>
          )}

          {/* BANK OFFER */}
          {RestData?.info?.customerOffer?.infos?.[0]?.description && (
            <div className="mt-2 bg-green-100 text-green-700 text-sm px-3 py-2 rounded-md">
              {RestData.info.customerOffer.infos[0].description}
            </div>
          )}
        </div>
      </a>
    </div>
  );
}
