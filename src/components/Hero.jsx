function Hero() {
  return (
    <section className="flex min-h-[600px] items-center px-8 py-16">
      {/* Left Content */}
      <div className="w-1/2">
        <p className="mb-4 text-sm font-semibold uppercase tracking-wider">
          Fast. Fresh. Delicious.
        </p>

        <h1 className="max-w-xl text-6xl font-bold leading-tight">
          Delicious food,
          <br />
          delivered to your door.
        </h1>

        <p className="mt-6 max-w-lg text-lg">
          Discover your favorite meals from the best restaurants around you
          and get them delivered straight to your doorstep.
        </p>

        {/* Search */}
        <div className="mt-8 flex max-w-xl gap-3">
          <input
            type="text"
            placeholder="Enter your location"
            className="flex-1 rounded-full border px-6 py-4 outline-none"
          />

          <button className="rounded-full px-7 py-4 font-semibold">
            Find Food
          </button>
        </div>
      </div>

      {/* Right Content */}
      <div className="flex w-1/2 justify-center">
        <div className="flex h-[450px] w-[450px] items-center justify-center rounded-full">
          <p className="text-center text-lg">
            Food Image
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;