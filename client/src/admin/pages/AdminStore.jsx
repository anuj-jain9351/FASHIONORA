
import { useState } from "react";
import { Store, Save } from "lucide-react";

export default function AdminStore() {
  const [store, setStore] = useState({
    name: "FASHIONORA",
    email: "support@fashionora.com",
    phone: "",
    address: "",
    currency: "INR",
  });

  const handleChange = (e) => {
    setStore({ ...store, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  localStorage.setItem("storeSettings", JSON.stringify(store));

  alert("Store settings saved successfully!");
};

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Store Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your FASHIONORA store information.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-3xl space-y-6 rounded-xl border border-gray-200 bg-white p-6"
      >
        <div className="flex items-center gap-3 border-b pb-5">
          <div className="rounded-lg bg-orange-100 p-3 text-orange-600">
            <Store size={24} />
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">Store Information</h2>
            <p className="text-sm text-gray-500">
              Basic details of your online store.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">Store Name</label>
            <input
              name="name"
              value={store.name}
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-orange-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Store Email</label>
            <input
              type="email"
              name="email"
              value={store.email}
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-orange-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Contact Number</label>
            <input
              name="phone"
              value={store.phone}
              onChange={handleChange}
              placeholder="Enter contact number"
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Currency</label>
            <select
              name="currency"
              value={store.currency}
              onChange={handleChange}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-orange-500"
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-medium">Store Address</label>
            <textarea
              name="address"
              value={store.address}
              onChange={handleChange}
              rows="3"
              placeholder="Enter store address"
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-orange-500"
            />
          </div>
        </div>

        <div className="flex justify-end border-t pt-5">
          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-orange-600"
          >
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}