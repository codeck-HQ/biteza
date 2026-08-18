function RestaurantCard({ restaurant }) {
  return (
    <article
      className="group overflow-hidden rounded-3xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      data-aos="fade-up"
    >
      {/* Restaurant Image */}
      <div className="relative overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Favorite */}
        <button
          type="button"
          aria-label={`Add ${restaurant.name} to favorites`}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg shadow-sm backdrop-blur transition hover:scale-105"
        >
          ♡
        </button>

        {/* Delivery Time */}
        <div className="absolute bottom-4 left-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-gray-800 shadow-sm">
          {restaurant.deliveryTime}
        </div>
      </div>

      {/* Restaurant Details */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900">
          {restaurant.name}
        </h3>

        <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
        <span>📍</span>
        {restaurant.location}
        </p>
        
        <p className="mt-1 text-sm text-gray-500">
          {restaurant.cuisine}
        </p>

        <div className="mt-4 flex items-center justify-between text-sm">
          <div className="flex items-center gap-1">
            <span className="text-orange-500">★</span>
            <span className="font-semibold text-gray-800">
              {restaurant.rating}
            </span>
          </div>

          <span className="text-gray-500">
            {restaurant.deliveryFee}
          </span>
        </div>
      </div>
    </article>
  );
}

export default RestaurantCard;