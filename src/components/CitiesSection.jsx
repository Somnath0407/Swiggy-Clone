export default function CitiesSection() {
  const foodCities = [
    "Bangalore", "Gurgaon", "Hyderabad", "Delhi",
    "Mumbai", "Pune", "Kolkata", "Chennai",
    "Ahmedabad", "Chandigarh", "Jaipur",
  ];

  const groceryCities = [...foodCities];

  return (
    <div className="w-[90%] mx-auto my-16">
      {/* FOOD DELIVERY */}
      <h2 className="text-2xl font-bold mb-6">Cities with food delivery</h2>

      <div className="grid grid-cols-4 gap-6">
        {foodCities.map((city, i) => (
          <div
            key={i}
            className="border rounded-xl py-4 text-center font-medium text-gray-700 cursor-pointer hover:shadow"
          >
            Order food online in {city}
          </div>
        ))}
        <div className="border rounded-xl py-4 text-center font-semibold text-orange-500 cursor-pointer">
          Show More ⌄
        </div>
      </div>

      {/* GROCERY DELIVERY */}
      <h2 className="text-2xl font-bold mt-16 mb-6">Cities with grocery delivery</h2>

      <div className="grid grid-cols-4 gap-6">
        {groceryCities.map((city, i) => (
          <div
            key={i}
            className="border rounded-xl py-4 text-center font-medium text-gray-700 cursor-pointer hover:shadow"
          >
            Order grocery delivery in {city}
          </div>
        ))}
        <div className="border rounded-xl py-4 text-center font-semibold text-orange-500 cursor-pointer">
          Show More ⌄
        </div>
      </div>
    </div>
  );
}
