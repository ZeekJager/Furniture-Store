import { BsCart3, BsMoonFill, BsSunFill } from "react-icons/bs";
import { FaBarsStaggered } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
import NavLinks from "./NavLinks";
import logo from "../assets/logo.webp";

import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/user/userSlice";

const Navbar = () => {
  const dispatch = useDispatch();

  const handleTheme = () => {
    dispatch(toggleTheme());
  };

  const numItemsInCart = useSelector((state) => state.cartState.numItemsInCart);
  const isDark = useSelector((state) => state.userState.theme) === "dracula";

  return (
    <nav className="bg-base-200">
      <div className="navbar align-element">
        <div className="navbar-start">
          {/* TITLE */}
          <NavLink to="/" className="hidden lg:flex btn text-3xl items-center">
            <img src={logo} alt="Deluxe Store" width={50} height={32} />
          </NavLink>
          {/* DROPDOWN */}
          <div className="dropdown">
            <label
              tabIndex={0}
              role="button"
              aria-label="Open menu"
              className="btn btn-ghost lg:hidden"
            >
              <FaBarsStaggered className="h-6 w-6" aria-hidden="true" />
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-200 rounded-box w-52"
            >
              <NavLinks />
            </ul>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal">
            <NavLinks />
          </ul>
        </div>
        <div className="navbar-end">
          {/* THEME SETUP */}
          {/* Checked = dark theme. Bound to the saved theme so the icon is right after a reload */}
          <label className="swap swap-rotate btn btn-ghost btn-circle btn-sm">
            <input
              type="checkbox"
              checked={isDark}
              onChange={handleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            />
            {/* sun icon*/}
            <BsSunFill className="swap-on h-4 w-4" aria-hidden="true" />
            {/* moon icon*/}
            <BsMoonFill className="swap-off h-4 w-4" aria-hidden="true" />
          </label>
          {/* CART LINK */}
          <NavLink
            to="/cart"
            aria-label={`Cart, ${numItemsInCart} ${numItemsInCart === 1 ? "item" : "items"}`}
            className="btn btn-ghost btn-circle btn-md ml-4"
          >
            <div className="indicator" aria-hidden="true">
              <BsCart3 className="h-6 w-6" />
              <span className="badge badge-sm badge-primary indicator-item">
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
