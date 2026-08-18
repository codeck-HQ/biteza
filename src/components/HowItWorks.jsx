function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Choose your food",
      description:
        "Browse restaurants and discover meals that match what you're craving.",
    },
    {
      number: "02",
      title: "Place your order",
      description:
        "Choose your meal, enter your details, and place your order in just a few taps.",
    },
    {
      number: "03",
      title: "Enjoy your meal",
      description:
        "Track your order and get your favorite food delivered straight to your door.",
    },
  ];

  return (
    <section className="px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div
          className="mx-auto max-w-2xl text-center"
          data-aos="fade-up"
        >
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-orange-500">
            Simple & easy
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            How Biteza works
          </h2>

          <p className="mt-4 text-gray-500">
            From craving to doorstep, getting your favorite food delivered is
            simple.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative text-center"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              {/* Number */}
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-lg font-bold text-white shadow-lg shadow-orange-500/20">
                {step.number}
              </div>

              <h3 className="mt-6 text-xl font-bold text-gray-900">
                {step.title}
              </h3>

              <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-500">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;