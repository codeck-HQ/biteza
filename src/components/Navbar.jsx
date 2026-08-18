import bitezaLogo from "../assets/images/biteza-logo.png";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5">
      {/* Left side: Logo + Navigation */}
      <div className="flex items-center gap-12">
        {/* Logo */}
      <a href="#" aria-label="Biteza home">
        <img
          src={bitezaLogo}
          alt="Biteza"
          className="h-10 w-auto object-contain"
        />
      </a>
      
        {/* Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <a href="#" className="text-sm font-medium">
            Home
          </a>

          <a href="#" className="text-sm font-medium">
            Restaurants
          </a>

          <a href="#" className="text-sm font-medium">
            About
          </a>

          <a href="#" className="text-sm font-medium">
            Contact
          </a>
        </div>
      </div>

      {/* Right side: Actions */}
      <div className="flex items-center gap-3">
        <button className="px-4 py-2 text-sm font-medium">
          Sign In
        </button>

        <button className="rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600">
          Get Started
        </button>
      </div>
    </nav>
  );
}

export default Navbar;