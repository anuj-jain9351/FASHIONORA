
import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, UserPlus } from "lucide-react";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-5 py-12 bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <UserPlus className="text-purple-600" size={26} />
          </div>

          <h1 className="text-3xl font-bold">Create Account</h1>
          <p className="text-gray-500 mt-2">
            Join FASHIONORA today
          </p>
        </div>

        <form onSubmit={(e) => e.preventDefault()}>

          <div className="mb-4">
            <label className="block font-medium mb-2">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              required
              className="w-full border rounded-lg px-4 py-3 outline-none focus:border-purple-600"
            />
          </div>

          <div className="mb-4">
            <label className="block font-medium mb-2">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full border rounded-lg px-4 py-3 outline-none focus:border-purple-600"
            />
          </div>

          <div className="mb-4">
            <label className="block font-medium mb-2">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create password"
                required
                className="w-full border rounded-lg px-4 py-3 pr-12 outline-none focus:border-purple-600"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3.5 text-gray-500"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="mb-6">
            <label className="block font-medium mb-2">Confirm Password</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm password"
                required
                className="w-full border rounded-lg px-4 py-3 pr-12 outline-none focus:border-purple-600"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-3.5 text-gray-500"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-gray-600 mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-600 font-semibold">
            Login
          </Link>
        </p>

      </div>
    </section>
  );
}
