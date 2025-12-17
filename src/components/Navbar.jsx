import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between py-4">
          {/* LOGO */}
          <img
            src="https://www.svbelting.com/img/logo.png"
            alt="SV Belting"
            className="h-12 md:h-14"
          />

          {/* DESKTOP MENU */}
          {/* <nav className="hidden md:flex gap-6 font-medium text-gray-700"> */}
          <nav className="hidden md:flex gap-6 
                font-oswald font-semibold uppercase 
                tracking-wide text-gray-700 text-sm">

            <a href="#" className="hover:text-orange-600">
              Home
            </a>
            <a href="#" className="hover:text-orange-600">
              Profile
            </a>
            <a href="#" className="hover:text-orange-600">
              Categories
            </a>
            <a href="#" className="hover:text-orange-600">
              Online Store
            </a>
            <a href="#" className="hover:text-orange-600">
              Applications
            </a>
            <a href="#" className="hover:text-orange-600">
              Brands
            </a>
            <a href="#" className="hover:text-orange-600">
              Testimonials
            </a>
            <a href="#" className="hover:text-orange-600">
              Contact
            </a>
          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden text-gray-800"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? (
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white border-t">
          <nav className="flex flex-col px-4 py-4 gap-4 font-medium text-gray-700">
            <a href="#" onClick={() => setOpen(false)}>
              Home
            </a>
            <a href="#" onClick={() => setOpen(false)}>
              Profile
            </a>
            <a href="#" onClick={() => setOpen(false)}>
              Categories
            </a>
            <a href="#" onClick={() => setOpen(false)}>
              Online Store
            </a>
            <a href="#" onClick={() => setOpen(false)}>
              Applications
            </a>
            <a href="#" onClick={() => setOpen(false)}>
              Brands
            </a>
            <a href="#" onClick={() => setOpen(false)}>
              Testimonials
            </a>
            <a href="#" onClick={() => setOpen(false)}>
              Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
