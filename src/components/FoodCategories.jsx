import pizzaImage from "../assets/images/categories/pizza.jpg";
import burgerImage from "../assets/images/categories/burgers.jpg";
import chickenImage from "../assets/images/categories/chicken.jpg";
import abachaImage from "../assets/images/categories/abacha.jpg";
import drinksImage from "../assets/images/categories/drinks.jpg";
import basmatiImage from "../assets/images/categories/basmati_rice.jpg";
import chineseRiceImage from "../assets/images/categories/chinese_rice.jpg";
import yamImage from "../assets/images/categories/yam.jpg";

const categories = [
  {
    name: "Pizza",
    image: pizzaImage,
  },
  {
    name: "Burgers",
    image: burgerImage,
  },
  {
    name: "Chicken",
    image: chickenImage,
  },
  {
    name: "Abacha",
    image: abachaImage,
  },
  {
    name: "Drinks",
    image: drinksImage,
  },
  {
    name: "Rice",
    image: basmatiImage,
  },
  {
    name: "Chinese",
    image: chineseRiceImage,
  },
  {
    name: "Yam & Sauce",
    image: yamImage,
  },
];

function FoodCategories() {
  return (
    <section className="px-5 py-16 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div
          className="mb-10 flex items-end justify-between"
          data-aos="fade-up"
        >
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
              Explore
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              What are you craving?
            </h2>
          </div>

          <button className="hidden text-sm font-semibold text-orange-500 transition hover:text-orange-600 sm:block">
            View all →
          </button>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category, index) => (
            <div
              key={category.name}
              className="group cursor-pointer"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="overflow-hidden rounded-3xl bg-orange-50">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-40 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-44 lg:h-40"
                />
              </div>

              <h3 className="mt-3 text-center text-sm font-semibold text-gray-800">
                {category.name}
              </h3>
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

export default FoodCategories;