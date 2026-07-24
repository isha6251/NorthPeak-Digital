import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  const links = ["Home", "Services", "Testimonials", "Pricing", "Contact"];

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#home" className="text-xl font-semibold tracking-tight text-slate-900">
          NorthPeak<span className="text-blue-600"> Digital</span>
        </a>

        <ul className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          {links.map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} className="transition hover:text-blue-600">
                {item}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600 md:inline-flex"
        >
          Let’s Talk
        </a>

        <button
          onClick={() => setMenu(!menu)}
          className="rounded-full border border-slate-200 p-2 text-2xl text-slate-700 md:hidden"
          aria-label="Toggle menu"
        >
          {menu ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {menu && (
        <div className="border-t border-slate-200 bg-white/95 px-6 py-4 shadow-md md:hidden">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenu(false)}
              className="block rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;