
import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Package,
  RefreshCw,
} from "lucide-react";
import API from "../../api/axios";

const initialForm = {
  name: "",
  description: "",
  price: "",
  category: "Men",
  subCategory: "",
  images: "",
  sizes: "",
  stock: "0",
  isFeatured: false,
};

export default function AdminProducts() {
    console.log("ADMIN PRODUCTS COMPONENT LOADED");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(initialForm);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

const response = await API.get("/products");

console.log("API RESPONSE:", response.data);
console.log("PRODUCTS:", response.data.products);

setProducts(response.data.products || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Products load nahi ho paye."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openAddForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price ?? "",
      category: product.category || "Men",
      subCategory: product.subCategory || "",
      images: (product.images || []).join("\n"),
      sizes: (product.sizes || []).join(", "),
      stock: product.stock ?? 0,
      isFeatured: product.isFeatured || false,
    });

    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const imageList = form.images
      .split(/[\n,]+/)
      .map((item) => item.trim())
      .filter(Boolean);

    const sizeList = form.sizes
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    if (imageList.length === 0) {
      alert("At least one product image URL is required.");
      return;
    }

    const productData = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category,
      subCategory: form.subCategory.trim(),
      images: imageList,
      sizes: sizeList,
      stock: Number(form.stock),
      isFeatured: form.isFeatured,
    };

    try {
      setSaving(true);

      if (editingId) {
        await API.put(`/products/${editingId}`, productData);
        alert("Product updated successfully!");
      } else {
        await API.post("/products", productData);
        alert("Product added successfully!");
      }

      setShowForm(false);
      setEditingId(null);
      setForm(initialForm);
      await fetchProducts();
    } catch (err) {
      alert(
        err.response?.data?.message || "Product save nahi ho paya."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((item) => item._id !== id));
      alert("Product deleted successfully!");
    } catch (err) {
      alert(
        err.response?.data?.message || "Product delete nahi ho paya."
      );
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Products Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Add, edit and manage your store products.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600"
        >
          <Plus size={19} />
          Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Total Products</p>
          <h2 className="mt-2 text-2xl font-bold">{products.length}</h2>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Men Products</p>
          <h2 className="mt-2 text-2xl font-bold">
            {products.filter((p) => p.category === "Men").length}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5">
          <p className="text-sm text-gray-500">Women Products</p>
          <h2 className="mt-2 text-2xl font-bold">
            {products.filter((p) => p.category === "Women").length}
          </h2>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-lg border py-2.5 pl-10 pr-3 outline-none focus:border-orange-500"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-lg border px-4 py-2.5 outline-none focus:border-orange-500"
        >
          <option value="All">All Categories</option>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
        </select>

        <button
          onClick={fetchProducts}
          className="flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 hover:bg-gray-50"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </div>
      )}

      <div className="overflow-hidden rounded-xl border bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Featured</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product._id} className="border-t">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {product.images?.[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
                          <Package size={20} />
                        </div>
                      )}

                      <div>
                        <p className="font-semibold text-gray-800">
                          {product.name}
                        </p>
                        <p className="text-xs text-gray-400">
                          {product.subCategory}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="p-4">{product.category}</td>

                  <td className="p-4 font-medium">
                    ₹{Number(product.price).toLocaleString("en-IN")}
                  </td>

                  <td className="p-4">
                    <span className={product.stock > 0 ? "text-green-600" : "text-red-600"}>
                      {product.stock}
                    </span>
                  </td>

                  <td className="p-4">
                    {product.isFeatured ? "Yes" : "No"}
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditForm(product)}
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                        title="Edit product"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => handleDelete(product._id)}
                        className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                        title="Delete product"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {!loading && filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-12 text-center text-gray-400">
                    No products found.
                  </td>
                </tr>
              )}

              {loading && (
                <tr>
                  <td colSpan="6" className="p-12 text-center text-gray-400">
                    Loading products...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-6 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                {editingId ? "Edit Product" : "Add New Product"}
              </h2>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium">Product Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
                  placeholder="Enter product name"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
                  placeholder="Product description"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-medium">Price (₹)</label>
                  <input
                    name="price"
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">Stock</label>
                  <input
                    name="stock"
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">Category</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
                  >
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">Sub Category</label>
                  <input
                    name="subCategory"
                    value={form.subCategory}
                    onChange={handleChange}
                    required
                    placeholder="e.g. T-Shirts"
                    className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Image URLs
                </label>
                <textarea
                  name="images"
                  value={form.images}
                  onChange={handleChange}
                  required
                  rows="3"
                  placeholder={"Paste image URLs, one per line"}
                  className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
                />
                <p className="mt-1 text-xs text-gray-400">
                  Add one or more image URLs, each on a new line.
                </p>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Sizes
                </label>
                <input
                  name="sizes"
                  value={form.sizes}
                  onChange={handleChange}
                  placeholder="S, M, L, XL"
                  className="w-full rounded-lg border p-3 outline-none focus:border-orange-500"
                />
              </div>

              <label className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  name="isFeatured"
                  checked={form.isFeatured}
                  onChange={handleChange}
                  className="h-4 w-4 accent-orange-500"
                />
                Show as featured product
              </label>

              <div className="flex justify-end gap-3 border-t pt-5">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border px-5 py-2.5 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-orange-500 px-6 py-2.5 font-semibold text-white hover:bg-orange-600 disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Product"
                    : "Save Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
