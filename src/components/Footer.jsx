function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <a
              href="#"
              className="text-2xl font-extrabold tracking-tight text-gray-900"
            >
              Bite<span className="text-orange-500">za</span>
            </a>

            <p className="mt-4 text-sm leading-6 text-gray-500">
              Discover great food from your favorite restaurants and have it
              delivered straight to your door.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-x-16 gap-y-8 sm:grid-cols-3">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">
                Explore
              </h3>

              <ul className="mt-4 space-y-3 text-sm text-gray-500">
                <li>
                  <a href="#" className="transition hover:text-orange-500">
                    Restaurants
                  </a>
                </li>
                <li>
                  <a href="#" className="transition hover:text-orange-500">
                    Categories
                  </a>
                </li>
                <li>
                  <a href="#" className="transition hover:text-orange-500">
                    Offers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900">
                Company
              </h3>

              <ul className="mt-4 space-y-3 text-sm text-gray-500">
                <li>
                  <a href="#" className="transition hover:text-orange-500">
                    About us
                  </a>
                </li>
                <li>
                  <a href="#" className="transition hover:text-orange-500">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="transition hover:text-orange-500">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900">
                Follow us
              </h3>

              <ul className="mt-4 space-y-3 text-sm text-gray-500">
                <li>
                  <a href="#" className="transition hover:text-orange-500">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="transition hover:text-orange-500">
                    X
                  </a>
                </li>
                <li>
                  <a href="#" className="transition hover:text-orange-500">
                    TikTok
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col gap-4 border-t border-gray-100 pt-6 text-sm text-gray-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Biteza. Designed & built by {"Codeck."}.</p>

          <div className="flex gap-6">
            <a href="#" className="transition hover:text-gray-700">
              Privacy
            </a>

            <a href="#" className="transition hover:text-gray-700">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;