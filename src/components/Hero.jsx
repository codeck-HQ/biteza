import heroImage from "../assets/images/biteza-hero.png";

function Hero() {
  return (
    <section className="relative overflow-hidden px-5 py-12 sm:px-8 sm:py-16 lg:min-h-[650px]">
      <div className="mx-auto flex max-w-7xl flex-col items-center lg:flex-row">
        {/* Left Content */}
        <div
          className="z-10 w-full lg:w-1/2"
          data-aos="fade-right"
        >
          <p
            className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-orange-500"
            data-aos="fade-up"
          >
            Fast. Fresh. Delicious.
          </p>

          <h1
            className="max-w-2xl text-5xl font-extrabold leading-[1.05] tracking-tight text-gray-900 sm:text-6xl lg:text-7xl"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Delicious food,
            <br />
            delivered to{" "}
            <span className="text-orange-500">your door.</span>
          </h1>

          <p
            className="mt-6 max-w-xl text-base leading-7 text-gray-600 sm:text-lg"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Discover your favorite meals from the best restaurants around you
            and get them delivered fresh and fast, straight to your doorstep.
          </p>

          {/* Search */}
          <div
            className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div className="flex flex-1 items-center rounded-full border border-gray-200 bg-white px-5 shadow-sm transition focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100">
              <input
                type="text"
                placeholder="Enter your location"
                className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-gray-400 sm:text-base"
              />
            </div>

            <button className="rounded-full bg-orange-500 px-8 py-4 font-semibold text-white shadow-lg shadow-orange-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-orange-500/30">
              Find Food
            </button>
          </div>

          {/* Trust indicators */}
          <div
            className="mt-8 flex flex-wrap gap-6 text-sm text-gray-500"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <span>✓ Fast delivery</span>
            <span>✓ Fresh meals</span>
            <span>✓ Trusted restaurants</span>
          </div>
        </div>

        {/* Right Content */}
        <div
          className="relative mt-16 flex w-full justify-center lg:mt-0 lg:w-1/2"
          data-aos="fade-left"
          data-aos-delay="200"
        >
          {/* Background Shape */}
          <div className="absolute h-[320px] w-[320px] rounded-full bg-orange-100/70 sm:h-[400px] sm:w-[400px] lg:h-[500px] lg:w-[500px]" />

          <img
            src={heroImage}
            alt="Delicious grilled chicken rice bowl"
            className="relative z-10 w-full max-w-[360px] object-contain drop-shadow-2xl sm:max-w-[420px] lg:max-w-[600px]"
          />

          {/* Delivery Badge */}
          <div className="absolute right-0 top-8 z-20 rounded-2xl bg-white px-3 py-3 shadow-xl sm:right-4 sm:top-16 sm:px-5 sm:py-4">
            <p className="text-[10px] font-medium text-gray-500 sm:text-xs">
              Estimated delivery
            </p>
            <p className="mt-1 text-lg font-bold text-gray-900">
              25–35 min
            </p>
          </div>

          {/* Restaurant Badge */}
          <div className="absolute bottom-8 left-0 z-20 rounded-2xl bg-white px-3 py-3 shadow-xl sm:bottom-16 sm:left-4 sm:px-5 sm:py-4">
            <p className="text-[10px] font-medium text-gray-500 sm:text-xs">
              Available restaurants
            </p>
            <p className="mt-1 text-sm font-bold text-orange-500 sm:text-lg">
              100+ nearby
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;