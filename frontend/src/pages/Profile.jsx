import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import MyOrdersPage from "./MyOrdersPage";
import { logoutUser } from "../redux/slices/authSlice";
import { clearCart } from "../redux/slices/cartSlice";

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  const handleLogout = () => {
    dispatch(logoutUser());
    dispatch(clearCart());
    navigate("/login");
  };

  const initials = (user?.name || "")
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="container mx-auto px-4 pb-20 pt-8 md:px-6 md:pt-12">
      <h1 className="font-display text-4xl leading-none md:text-6xl">Your account</h1>

      <div className="mt-10 grid gap-8 lg:grid-cols-[18rem_1fr] lg:gap-12">
        <aside className="h-fit rounded-3xl bg-mist p-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-harbor text-lg font-bold text-white">
            {initials || "?"}
          </div>
          <p className="mt-4 text-lg font-semibold">{user?.name}</p>
          <p className="break-all text-[15px] text-slate">{user?.email}</p>
          <button onClick={handleLogout} className="btn-outline mt-6 w-full bg-white">
            Log out
          </button>
        </aside>

        <MyOrdersPage />
      </div>
    </div>
  );
};

export default Profile;
