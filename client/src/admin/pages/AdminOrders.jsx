
import { useEffect, useState } from "react";
import { RefreshCw, ShoppingBag } from "lucide-react";
import API from "../../api/axios";

const statuses = [
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/orders/admin/all");
      setOrders(
        Array.isArray(response.data)
          ? response.data
          : response.data.orders || []
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Orders load nahi ho paye."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, orderStatus) => {
    try {
      setUpdatingId(id);

      await API.put(`/orders/admin/${id}/status`, {
        orderStatus,
      });

      setOrders((prev) =>
        prev.map((order) =>
          order._id === id
            ? { ...order, orderStatus }
            : order
        )
      );
    } catch (err) {
      alert(
        err.response?.data?.message || "Status update nahi hua."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-IN");
  };

  const getCustomerName = (order) => {
    return order.user?.name || order.shippingAddress?.name || "Customer";
  };

  const getItems = (order) => {
    return (order.items || [])
      .map((item) => item.product?.name || item.name || "Product")
      .join(", ");
  };

  const statusStyle = (status) => {
    const styles = {
      Processing: "bg-yellow-100 text-yellow-700",
      Shipped: "bg-blue-100 text-blue-700",
      Delivered: "bg-green-100 text-green-700",
      Cancelled: "bg-red-100 text-red-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Orders Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            View and manage customer orders.
          </p>
        </div>

        <button
          onClick={fetchOrders}
          className="flex items-center justify-center gap-2 rounded-xl border bg-white px-5 py-3 hover:bg-gray-50"
        >
          <RefreshCw size={18} />
          Refresh Orders
        </button>
      </div>

      <div className="rounded-xl border bg-white p-5">
        <p className="text-sm text-gray-500">Total Orders</p>
        <h2 className="mt-2 text-2xl font-bold">{orders.length}</h2>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-4">Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Products</th>
                <th className="p-4">Date</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Order Status</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order._id} className="border-t">
                  <td className="p-4 font-medium">
                    #{order._id?.slice(-8).toUpperCase()}
                  </td>

                  <td className="p-4">
                    <p className="font-semibold">
                      {getCustomerName(order)}
                    </p>
                    <p className="text-xs text-gray-400">
                      {order.user?.email || ""}
                    </p>
                  </td>

                  <td className="max-w-[220px] p-4">
                    <p className="truncate" title={getItems(order)}>
                      {getItems(order) || "-"}
                    </p>
                  </td>

                  <td className="p-4">
                    {formatDate(order.createdAt)}
                  </td>

                  <td className="p-4 font-semibold">
                    ₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}
                  </td>

                  <td className="p-4">
                    <p>{order.paymentMethod || "-"}</p>
                    <span className="text-xs text-gray-500">
                      {order.paymentStatus || "Pending"}
                    </span>
                  </td>

                  <td className="p-4">
                    <select
                      value={order.orderStatus || "Processing"}
                      disabled={updatingId === order._id}
                      onChange={(e) =>
                        updateStatus(order._id, e.target.value)
                      }
                      className={`rounded-lg border-0 px-3 py-2 text-xs font-semibold outline-none ${statusStyle(order.orderStatus)}`}
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}

              {!loading && orders.length === 0 && (
                <tr>
                  <td colSpan="7" className="p-12 text-center text-gray-400">
                    <ShoppingBag className="mx-auto mb-2" size={28} />
                    No orders found.
                  </td>
                </tr>
              )}

              {loading && (
                <tr>
                  <td colSpan="7" className="p-12 text-center text-gray-400">
                    Loading orders...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
