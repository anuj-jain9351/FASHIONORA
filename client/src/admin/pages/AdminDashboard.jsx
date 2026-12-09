
import { useEffect, useState } from "react";
import {
  Users,
  ShoppingBag,
  ClipboardList,
  IndianRupee,
  ArrowUpRight,
  Clock,
  RefreshCw,
} from "lucide-react";
import API from "../../api/axios";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalUsers: 0,
    recentOrders: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/admin/dashboard");
      setStats(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Dashboard data load nahi ho paya."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const cards = [
    {
      title: "Total Revenue",
      value: `₹${Number(stats.totalSales || 0).toLocaleString("en-IN")}`,
      note: "Store revenue",
      icon: IndianRupee,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders ?? 0,
      note: "All orders",
      icon: ClipboardList,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Products",
      value: stats.totalProducts ?? 0,
      note: "Store inventory",
      icon: ShoppingBag,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Total Customers",
      value: stats.totalUsers ?? 0,
      note: "Registered users",
      icon: Users,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <div className="space-y-8">

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Welcome back! Here is your store overview.
          </p>
        </div>

        <button
          onClick={fetchDashboard}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg border bg-white px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
          <p className="mt-1">
            Admin login aur backend API access check karein.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={23} />
                </div>
                <ArrowUpRight size={19} className="text-gray-400" />
              </div>

              <p className="mt-5 text-sm font-medium text-gray-500">
                {item.title}
              </p>

              <h2 className="mt-1 text-2xl font-bold text-gray-900">
                {loading ? "..." : item.value}
              </h2>

              <p className="mt-2 text-xs text-gray-400">{item.note}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900">
          Store Summary
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Your current store performance
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Products</p>
            <p className="mt-2 text-xl font-bold">
              {loading ? "..." : stats.totalProducts}
            </p>
          </div>

          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Orders</p>
            <p className="mt-2 text-xl font-bold">
              {loading ? "..." : stats.totalOrders}
            </p>
          </div>

          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-sm text-gray-500">Customers</p>
            <p className="mt-2 text-xl font-bold">
              {loading ? "..." : stats.totalUsers}
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-gray-900">Recent Orders</h3>
        <p className="mt-1 text-sm text-gray-500">
          Latest customer orders
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-3">Customer</th>
                <th className="p-3">Order ID</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {stats.recentOrders?.map((order) => (
                <tr key={order._id} className="border-b border-gray-100">
                  <td className="p-3 font-medium text-gray-800">
                    {order.user?.name || "Customer"}
                  </td>
                  <td className="p-3 text-gray-500">
                    #{order._id.slice(-6).toUpperCase()}
                  </td>
                  <td className="p-3 font-medium">
                    ₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}
                  </td>
                  <td className="p-3">
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-600">
                      {order.orderStatus}
                    </span>
                  </td>
                </tr>
              ))}

              {!loading && stats.recentOrders?.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-8 text-center text-gray-400">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {loading && (
            <p className="p-8 text-center text-gray-400">
              Loading orders...
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
