import { useEffect, useState } from "react";
import { BsBag, BsMoonFill, BsSunFill } from "react-icons/bs";
import { FaBarsStaggered } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import NavLinks from "./NavLinks";

import { useDispatch, useSelector } from "react-redux";
import { themes, toggleTheme } from "../features/user/userSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const numItemsInCart = useSelector((state) => state.cartState.numItemsInCart);
  const isDark = useSelector((state) => state.userState.theme) === themes.dark;

  // The mobile menu opens while focus is inside it (DaisyUI dropdown); track that for aria-expanded
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenuOnEscape = (e) => {
    // DaisyUI keeps the menu open while anything inside has focus, so Escape releases focus
    if (e.key === "Escape") document.activeElement?.blur();
  };

  // Add a shadow and a blurred backdrop once the page scrolls under the bar
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-30 transition-all duration-300 ${
        scrolled
          ? "bg-base-100/80 shadow-[0_8px_24px_-16px_rgb(0_0_0_/_0.4)] backdrop-blur-md"
          : "bg-base-100"
      }`}
    >
      <div className="navbar align-element min-h-[4.5rem] px-5 sm:px-8">
        <div className="navbar-start gap-x-2">
          {/* DROPDOWN */}
          <div
            className="dropdown"
            onFocus={() => setMenuOpen(true)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenuOpen(false)}
            onKeyDown={closeMenuOnEscape}
          >
            <label
              tabIndex={0}
              role="button"
              aria-label="Menu"
              aria-haspopup="true"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="btn btn-ghost btn-circle lg:hidden"
            >
              <FaBarsStaggered className="h-5 w-5" aria-hidden="true" />
            </label>
            <ul
              id="mobile-menu"
              tabIndex={0}
              className="menu dropdown-content z-[1] mt-3 w-56 rounded-box bg-base-200 p-3 shadow-xl"
            >
              <NavLinks mobile />
            </ul>
          </div>
          {/* WORDMARK */}
          <NavLink to="/" className="font-display text-2xl uppercase tracking-wide" aria-label="Deluxe Store home">
            Deluxe<span className="text-secondary">.</span>
          </NavLink>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-x-8">
            <NavLinks />
          </ul>
        </div>
        <div className="navbar-end gap-x-1">
          {/* Checked = dark theme. Bound to the saved theme so the icon is right after a reload */}
          <label className="swap swap-rotate btn btn-ghost btn-circle btn-sm">
            <input
              type="checkbox"
              checked={isDark}
              onChange={() => dispatch(toggleTheme())}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            />
            <BsSunFill className="swap-on h-4 w-4" aria-hidden="true" />
            <BsMoonFill className="swap-off h-4 w-4" aria-hidden="true" />
          </label>
          <NavLink
            to="/cart"
            aria-label={`Cart, ${numItemsInCart} ${numItemsInCart === 1 ? "item" : "items"}`}
            className="btn btn-ghost btn-circle"
          >
            <div className="indicator" aria-hidden="true">
              <BsBag className="h-5 w-5" />
              <span
                key={numItemsInCart}
                className="badge indicator-item badge-secondary badge-sm animate-fade-up font-mono"
              >
                {numItemsInCart}
              </span>
            </div>
          </NavLink>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
