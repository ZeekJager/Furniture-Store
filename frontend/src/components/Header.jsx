import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearCart } from "../features/cart/cartSlice";
import { logoutUser } from "../features/user/userSlice";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { signOut } from "../api/auth";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const user = useSelector((state) => state.userState.user);

  const handleLogout = () => {
    // Clear the HttpOnly cookie on the server; log out locally even if this fails
    signOut().catch(() => {});
    dispatch(clearCart());
    dispatch(logoutUser());
    // Only drop the user's private data. Removing every query would cancel the
    // home page loader's in-flight fetch and show the error screen.
    queryClient.removeQueries(["orders"]);
    navigate("/");
    toast.success("Logged out successfully");
  };

  return (
    <header className="bg-forest-deep text-cream">
      <div className="align-element flex items-center justify-center gap-x-6 py-2 font-mono text-[11px] uppercase tracking-[0.18em] sm:justify-between">
        <p className="hidden opacity-70 sm:block">Free delivery in Addis Ababa on selected pieces</p>
        {user ? (
          <div className="flex items-center gap-x-5">
            <p className="opacity-80">Hello, {user.username}</p>
            <button className="link-grow" onClick={handleLogout}>
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-x-5">
            <Link to="/login" className="link-grow">
              Sign in / Demo
            </Link>
            <Link to="/register" className="link-grow">
              Create account
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};
export default Header;
