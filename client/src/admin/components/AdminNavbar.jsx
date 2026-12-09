
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  Bell,
  Search,
  UserCircle,
  X,
  Package,
  ShoppingCart,
  Users,
} from "lucide-react";
import API from "../../api/axios";

const AdminNavbar = ({ onMenuClick }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [notifLoading, setNotifLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const pageTitles = {
    "/admin": "Admin Dashboard",
    "/admin/products": "Products Management",
    "/admin/orders": "Orders Management",
    "/admin/customers": "Customers Management",
    "/admin/store": "Store Management",
  };

  const pageTitle = pageTitles[location.pathname] || "Admin Panel";

  // Fetch search data
  useEffect(() => {
    const fetchSearchData = async () => {
      try {
        setLoading(true);

        const [productRes, orderRes, customerRes] = await Promise.all([
          API.get("/products"),
          API.get("/orders/admin/all"),
          API.get("/admin/users"),
        ]);

        setProducts(
          productRes.data.products || productRes.data || []
        );

        setOrders(
          orderRes.data.orders || orderRes.data || []
        );

        setCustomers(
          customerRes.data.users || customerRes.data || []
        );
      } catch (error) {
        console.error("Global search data error:", error);
      } finally {
        setLoading(false);
      }
    };

    if (searchOpen) {
      fetchSearchData();
    }
  }, [searchOpen]);

  const query = search.trim().toLowerCase();

  const filteredProducts = products
    .filter((p) =>
      `${p.name || ""} ${p.category || ""} ${p.subCategory || ""}`
        .toLowerCase()
        .includes(query)
    )
    .slice(0, 5);

  const filteredOrders = orders
    .filter((o) => {
      const orderId = String(o._id || "");
      const customerName =
        o.user?.name || o.shippingAddress?.name || "";
      const email = o.user?.email || "";

      return `${orderId} ${customerName} ${email}`
        .toLowerCase()
        .includes(query);
    })
    .slice(0, 5);

  const filteredCustomers = customers
    .filter((c) =>
      `${c.name || ""} ${c.email || ""}`
        .toLowerCase()
        .includes(query)
    )
    .slice(0, 5);

  const hasResults =
    filteredProducts.length ||
    filteredOrders.length ||
    filteredCustomers.length;

  const goToPage = (path) => {
    navigate(path);
    setSearch("");
    setSearchOpen(false);
    setNotifOpen(false);
  };

  // Fetch notifications
  const fetchNotifications = async () => {
    try {
      setNotifLoading(true);

      const response = await API.get("/orders/admin/all");

      const allOrders = Array.isArray(response.data)
        ? response.data
        : response.data.orders || [];

      setNotifications(
        allOrders
          .filter((order) => order.orderStatus === "Processing")
          .sort(
            (a, b) =>
              new Date(b.createdAt) - new Date(a.createdAt)
          )
          .slice(0, 5)
      );
    } catch (error) {
      console.error("Notification error:", error);
    } finally {
      setNotifLoading(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 sm:h-20 items-center justify-between gap-2 border-b border-gray-200 bg-white px-2 sm:px-5 lg:px-8">

      {/* Left Section */}
      <div className="flex min-w-0 items-center gap-2 sm:gap-4">

        {/* Mobile Menu */}
        <button
          onClick={onMenuClick}
          className="shrink-0 rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
        >
          <Menu size={23} />
        </button>

        {/* Page Title */}
        <div className="min-w-0">
          <h2 className="truncate text-sm font-bold text-gray-800 sm:text-lg">
            {pageTitle}
          </h2>

          <p className="hidden text-xs text-gray-500 sm:block">
            Manage your online store
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-4">

        {/* Search */}
        <div className="relative">
          <button
            onClick={() => {
              setSearchOpen(!searchOpen);
              setNotifOpen(false);
            }}
            className="rounded-full bg-gray-100 p-2 sm:p-2.5 text-gray-600 hover:bg-gray-200"
          >
            {searchOpen ? <X size={19} /> : <Search size={19} />}
          </button>

          {searchOpen && (
            <div className="fixed left-3 right-3 top-[72px] z-50 max-h-[75vh] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl sm:absolute sm:left-auto sm:right-0 sm:top-14 sm:w-[420px] sm:max-w-[90vw]">

              {/* Search Input */}
              <div className="border-b p-3">
                <input
                  type="text"
                  autoFocus
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search products, orders, customers..."
                  className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-orange-500"
                />
              </div>

              {/* Search Results */}
              <div className="max-h-[60vh] overflow-y-auto p-3">

                {!query ? (
                  <p className="py-5 text-center text-sm text-gray-400">
                    Search products, orders or customers
                  </p>
                ) : loading ? (
                  <p className="py-5 text-center text-sm text-gray-500">
                    Searching...
                  </p>
                ) : !hasResults ? (
                  <p className="py-5 text-center text-sm text-gray-500">
                    No results found.
                  </p>
                ) : (
                  <>
                    {/* Products */}
                    {filteredProducts.length > 0 && (
                      <div className="mb-4">
                        <p className="mb-2 text-xs font-semibold uppercase text-gray-400">
                          Products
                        </p>

                        {filteredProducts.map((product) => (
                          <button
                            key={product._id}
                            onClick={() => goToPage("/admin/products")}
                            className="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-gray-50"
                          >
                            <Package
                              size={18}
                              className="shrink-0 text-orange-500"
                            />

                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-gray-800">
                                {product.name}
                              </p>

                              <p className="text-xs text-gray-500">
                                {product.category} · ₹{product.price}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Orders */}
                    {filteredOrders.length > 0 && (
                      <div className="mb-4">
                        <p className="mb-2 text-xs font-semibold uppercase text-gray-400">
                          Orders
                        </p>

                        {filteredOrders.map((order) => (
                          <button
                            key={order._id}
                            onClick={() => goToPage("/admin/orders")}
                            className="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-gray-50"
                          >
                            <ShoppingCart
                              size={18}
                              className="shrink-0 text-orange-500"
                            />

                            <div className="min-w-0">
                              <p className="text-sm font-medium text-gray-800">
                                Order #{String(order._id).slice(-6)}
                              </p>

                              <p className="truncate text-xs text-gray-500">
                                {order.user?.name ||
                                  order.shippingAddress?.name ||
                                  "Customer"}{" "}
                                · ₹{order.totalAmount}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Customers */}
                    {filteredCustomers.length > 0 && (
                      <div>
                        <p className="mb-2 text-xs font-semibold uppercase text-gray-400">
                          Customers
                        </p>

                        {filteredCustomers.map((customer) => (
                          <button
                            key={customer._id}
                            onClick={() => goToPage("/admin/customers")}
                            className="flex w-full items-center gap-3 rounded-lg p-2 text-left hover:bg-gray-50"
                          >
                            <Users
                              size={18}
                              className="shrink-0 text-orange-500"
                            />

                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium text-gray-800">
                                {customer.name}
                              </p>

                              <p className="truncate text-xs text-gray-500">
                                {customer.email}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => {
              const nextState = !notifOpen;

              setNotifOpen(nextState);
              setSearchOpen(false);

              if (nextState) {
                fetchNotifications();
              }
            }}
            className="relative rounded-full bg-gray-100 p-2 sm:p-2.5 text-gray-600 hover:bg-gray-200"
          >
            <Bell size={19} />

            {notifications.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-xs text-white">
                {notifications.length}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="fixed left-3 right-3 top-[72px] z-50 max-h-[75vh] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl sm:absolute sm:left-auto sm:right-0 sm:top-14 sm:w-[350px] sm:max-w-[90vw]">

              {/* Notification Header */}
              <div className="flex items-center justify-between border-b p-4">
                <h3 className="font-semibold text-gray-800">
                  Notifications
                </h3>

                <button
                  onClick={fetchNotifications}
                  className="text-xs text-orange-500 hover:text-orange-600"
                >
                  Refresh
                </button>
              </div>

              {/* Notification List */}
              <div className="max-h-[55vh] overflow-y-auto">
                {notifLoading ? (
                  <p className="p-5 text-center text-sm text-gray-500">
                    Loading notifications...
                  </p>
                ) : notifications.length === 0 ? (
                  <p className="p-5 text-center text-sm text-gray-500">
                    No new order notifications.
                  </p>
                ) : (
                  notifications.map((order) => (
                    <button
                      key={order._id}
                      onClick={() => {
                        navigate("/admin/orders");
                        setNotifOpen(false);
                      }}
                      className="flex w-full gap-3 border-b p-4 text-left hover:bg-gray-50"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                        <ShoppingCart size={18} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-800">
                          New order received
                        </p>

                        <p className="text-xs text-gray-500">
                          Order #{String(order._id).slice(-6)}
                        </p>

                        <p className="mt-1 text-xs text-orange-600">
                          ₹{order.totalAmount} · Processing
                        </p>
                      </div>
                    </button>
                  ))
                )}
              </div>

              {/* View All */}
              <button
                onClick={() => {
                  navigate("/admin/orders");
                  setNotifOpen(false);
                }}
                className="w-full bg-gray-50 p-3 text-sm font-semibold text-orange-600 hover:bg-gray-100"
              >
                View All Orders
              </button>
            </div>
          )}
        </div>

        {/* Admin Profile */}
        <div className="flex shrink-0 items-center gap-1 border-l border-gray-200 pl-2 sm:gap-2 sm:pl-4 lg:pl-5">
          <UserCircle
            size={30}
            className="text-gray-500 sm:h-[34px] sm:w-[34px]"
          />

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">
              {user.name || "Administrator"}
            </p>

            <p className="text-xs text-gray-500">
              {user.role || "Store Admin"}
            </p>
          </div>
        </div>

      </div>
    </header>
  );
};

export default AdminNavbar;
