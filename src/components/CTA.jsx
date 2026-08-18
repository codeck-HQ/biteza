function CTA() {
  return (
    <section className="px-5 py-20 sm:px-8 lg:py-28">
      <div
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-black/90 px-6 py-16 shadow-2xl backdrop-blur-2xl sm:px-12 lg:px-20 lg:py-20"
        data-aos="fade-up"
      >
        {/* Subtle orange glow */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-72 w-72 rounded-full bg-orange-400/5 blur-3xl" />

        <div className="relative flex flex-col items-center justify-between gap-10 lg:flex-row lg:text-left">
          {/* Content */}
          <div className="max-w-2xl text-center lg:text-left">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">
              Ready when you are
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Good food is just a few clicks away.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-gray-400 sm:text-lg">
              Discover great restaurants, order your favorite meals, and enjoy
              delicious food delivered straight to your door.
            </p>
          </div>

          {/* CTA */}
          <div className="relative shrink-0">
            <button
              type="button"
              className="group rounded-full border border-white/10 bg-white px-7 py-4 font-semibold text-black shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:text-white hover:shadow-orange-500/20"
            >
              Explore restaurants
              <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;