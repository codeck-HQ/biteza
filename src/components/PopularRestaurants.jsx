import RestaurantCard from "./RestaurantCard";

import nokImage from "../assets/images/restaurants/nok-by-alar.jpg";
import yellowChilliImage from "../assets/images/restaurants/yellow-chilli.png";
import ofadaBoyImage from "../assets/images/restaurants/ofada-boy.jpg";
import shiroImage from "../assets/images/restaurants/shiro-lagos.png";

const restaurants = [
  {
    name: "NOK by Alara",
    cuisine: "Contemporary African",
    location: "Victoria Island",
    rating: "4.8",
    deliveryTime: "30–40 min",
    deliveryFee: "Delivery fee: ₦1,000",
    image: nokImage,
  },
  {
    name: "Yellow Chilli",
    cuisine: "Nigerian • African",
    location: "ikeja",
    rating: "4.7",
    deliveryTime: "25–35 min",
    deliveryFee: "Delivery fee: ₦2,000",
    image: yellowChilliImage,
  },
  {
    name: "Ofada Boy",
    cuisine: "Nigerian • Ofada",
    location: "lekki",
    rating: "4.8",
    deliveryTime: "25–35 min",
    deliveryFee: "Delivery fee: ₦4,000",
    image: ofadaBoyImage,
  },
  {
    name: "Shiro Lagos",
    cuisine: "Pan-Asian",
    location: "ikoyi",
    rating: "4.7",
    deliveryTime: "30–40 min",
    deliveryFee: "Delivery fee: ₦1,500",
    image: shiroImage,
  },
];

function PopularRestaurants() {
  return (
    <section className="bg-gray-50 px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div
          className="mb-10 flex items-end justify-between"
          data-aos="fade-up"
        >
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Popular near you
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Top restaurants
            </h2>

            <p className="mt-3 max-w-lg text-gray-500">
              Discover highly rated restaurants and great places to eat near
              you.
            </p>
          </div>

          <button className="hidden text-sm font-semibold text-orange-500 transition hover:text-orange-600 sm:block">
            View all →
          </button>
        </div>

        {/* Restaurant Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {restaurants.map((restaurant, index) => (
            <div
              key={restaurant.name}
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <RestaurantCard restaurant={restaurant} />
            </div>
          ))}
        </div>

        {/* Mobile View All */}
        <button className="mt-8 w-full text-sm font-semibold text-orange-500 sm:hidden">
          View all →
        </button>
      </div>
    </section>
  );
}

export default PopularRestaurants;