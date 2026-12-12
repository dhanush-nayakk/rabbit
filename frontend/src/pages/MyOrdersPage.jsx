import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserOrders } from "../redux/slices/orderSlice";
import { logoutUser } from "../redux/slices/authSlice";
import { clearCart } from "../redux/slices/cartSlice";
import { TableRowsSkeleton } from "../components/Common/Skeleton";
import { formatPrice } from "../utils/format";

const headings = ["Item", "Order", "Placed", "Ship to", "Items", "Total", "Status"];

const MyOrdersPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { orders, loading: ordersLoading, error } = useSelector((state) => state.orders);
  // Show the skeleton on first paint too, before the request has started
  const [requested, setRequested] = useState(false);
  const loading = ordersLoading || !requested;

  useEffect(() => {
    dispatch(fetchUserOrders())
      .unwrap()
      .catch((err) => {
        // Expired or invalid session: sign out and ask the user to log in again
        if (err?.status === 401) {
          dispatch(logoutUser());
          dispatch(clearCart());
          navigate("/login?redirect=/profile", { replace: true });
        }
      });
    setRequested(true);
  }, [dispatch, navigate]);

  const openOrder = (orderId) => navigate(`/order/${orderId}`);

  return (
    <section aria-labelledby="orders-title" className="min-w-0">
      <h2 id="orders-title" className="font-wide text-2xl font-bold">
        Orders
      </h2>

      {error ? (
        <p className="mt-6 rounded-2xl bg-umbrella-50 px-6 py-6">
          Your orders couldn't be loaded. Refresh the page to try again. ({error})
        </p>
      ) : !loading && orders.length === 0 ? (
        <div className="mt-6 rounded-3xl bg-mist px-6 py-14 text-center">
          <p className="font-wide text-lg font-bold">No orders yet</p>
          <p className="mt-1 text-slate">When you place an order, it will show up here.</p>
          <Link to="/collections/all" className="btn-primary mt-6">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[44rem] text-left text-[15px]">
            <thead className="border-b border-line bg-mist/60 text-sm text-slate">
              <tr>
                {headings.map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody aria-busy={loading}>
              {loading ? (
                <TableRowsSkeleton rows={3} cols={headings.length} />
              ) : (
                orders.map((order) => (
                  <tr
                    key={order._id}
                    onClick={() => openOrder(order._id)}
                    className="cursor-pointer border-b border-line transition-colors last:border-0 hover:bg-mist/50"
                  >
                    <td className="px-4 py-3">
                      <img
                        src={order.orderItems[0]?.image}
                        alt={order.orderItems[0]?.name || ""}
                        className="h-12 w-12 rounded-lg bg-mist object-cover"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        to={`/order/${order._id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="tabular font-medium hover:underline"
                      >
                        #{order._id.slice(-8).toUpperCase()}
                      </Link>
                    </td>
                    <td className="tabular whitespace-nowrap px-4 py-3 text-slate">
                      {new Date(order.createdAt).toLocaleDateString(undefined, {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-4 py-3 text-slate">
                      {order.shippingAddress
                        ? `${order.shippingAddress.city}, ${order.shippingAddress.country}`
                        : "—"}
                    </td>
                    <td className="tabular px-4 py-3">{order.orderItems.length}</td>
                    <td className="tabular px-4 py-3 font-semibold">
                      {formatPrice(order.paymentMethod?.totalPrice)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                          order.isPaid ? "bg-mist text-harbor" : "bg-umbrella-50 text-umbrella"
                        }`}
                      >
                        {order.isPaid ? "Paid" : "Payment pending"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default MyOrdersPage;
