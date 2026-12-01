import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

const links = [
  { id: 1, url: "/", text: "Home" },
  { id: 2, url: "about", text: "About" },
  { id: 3, url: "contact", text: "Contact" },
  { id: 4, url: "products", text: "Shop" },
  { id: 5, url: "cart", text: "Cart" },
  { id: 6, url: "checkout", text: "Checkout" },
  { id: 7, url: "orders", text: "Orders" },
];

// mobile: rendered inside the drop-down menu, so use daisyUI menu styling instead of underlines
const NavLinks = ({ mobile = false }) => {
  const user = useSelector((state) => state.userState.user);
  return (
    <>
      {links.map((link) => {
        const { id, url, text } = link;
        if ((url === "checkout" || url === "orders") && !user) return null;
        return (
          <li key={id}>
            <NavLink
              to={url}
              end={url === "/"}
              className={
                mobile
                  ? "font-mono text-xs uppercase tracking-[0.15em]"
                  : "link-grow px-0 font-mono text-xs uppercase tracking-[0.15em] !bg-transparent !text-current"
              }
            >
              {text}
            </NavLink>
          </li>
        );
      })}
    </>
  );
};
export default NavLinks;
