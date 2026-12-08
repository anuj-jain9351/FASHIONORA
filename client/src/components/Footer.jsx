import { Camera, Globe, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
export default function Footer() {
const [email, setEmail] = useState("");
const [message, setMessage] = useState("");

const handleSubscribe = (e) => {
  e.preventDefault();

  const savedEmails = JSON.parse(
    localStorage.getItem("newsletterEmails") || "[]"
  );

  if (savedEmails.includes(email.trim().toLowerCase())) {
    setMessage("You are already subscribed!");
    return;
  }

  savedEmails.push(email.trim().toLowerCase());

  localStorage.setItem(
    "newsletterEmails",
    JSON.stringify(savedEmails)
  );

  setMessage("Thank you for subscribing!");
  setEmail("");
};

  return (
    <>
      {/* Newsletter */}
  <section className="bg-purple-50 py-16 px-5 text-center">
  <h2 className="text-3xl font-bold">
    Join Our Fashion Club
  </h2>

  <p className="text-gray-600 mt-3">
    Get updates about new collections and exclusive offers.
  </p>

  <form
    onSubmit={handleSubscribe}
    className="flex max-w-md mx-auto mt-6 gap-2"
  >
    <input
      type="email"
      value={email}
      onChange={(e) => {
        setEmail(e.target.value);
        setMessage("");
      }}
      placeholder="Enter your email"
      required
      className="flex-1 min-w-0 px-4 py-3 border rounded-lg outline-none focus:border-purple-600"
    />

    <button
      type="submit"
      className="bg-black text-white px-5 py-3 rounded-lg hover:bg-purple-700"
    >
      Subscribe
    </button>
  </form>

  {message && (
    <p className="mt-4 text-sm font-medium text-purple-700">
      {message}
    </p>
  )}
</section>
      {/* Footer */}
      <footer id="footer" className="bg-[#171717] text-white px-6 py-12">

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          <div>
            <h2 className="text-2xl font-black">
              FASHION<span className="text-purple-400">ORA.</span>
            </h2>
            <p className="text-gray-400 mt-4 text-sm leading-6">
              Discover your style with our latest men's and women's fashion collections.
            </p>
<div className="flex gap-4 mt-5">
  <Camera className="cursor-pointer hover:text-purple-400" />
  <Globe className="cursor-pointer hover:text-purple-400" />
  <Mail className="cursor-pointer hover:text-purple-400" />
</div>
          </div>

          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><Link to={"/"} className="hover:text-white">Home</Link></li>
              <li><Link to={"/men"} className="hover:text-white">Men</Link></li>
              <li><Link to={"/women"} className="hover:text-white">Women</Link></li>
              <li><Link to={"/products"} className="hover:text-white">Collections</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Customer Service</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>Contact Us</li>
              <li>Shipping Policy</li>
              <li>Return Policy</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Contact</h3>
            <p className="text-gray-400 text-sm">
              Email: anujchandaliya935129@gmail.com
            </p>
            <p className="text-gray-400 text-sm mt-3">
              Customer Support: Mon-Sat
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
          © 2026 FASHIONORA. All Rights Reserved.
        </div>

      </footer>
    </>
  );
}
