
import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = (e) => {
  e.preventDefault();

  const phoneNumber = "9351290213"; 

  const message = `
New Contact Form Message - FASHIONORA

Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}
  `;

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");

  setFormData({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
};

  return (
    <section className="max-w-7xl mx-auto px-5 py-16">
      <div className="text-center mb-12">
        <p className="text-purple-600 uppercase tracking-widest text-sm font-semibold">
          Get In Touch
        </p>
        <h1 className="text-4xl md:text-5xl font-bold mt-3">
          Contact Us
        </h1>
        <p className="text-gray-500 mt-4">
          Have a question? We would love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="flex gap-4 items-center">
            <Mail className="text-purple-600" size={28} />
            <div>
              <h3 className="font-bold">Email</h3>
              <p className="text-gray-500">support@fashionora.com</p>
            </div>
          </div>

          <div className="flex gap-4 items-center">
            <Phone className="text-purple-600" size={28} />
            <div>
              <h3 className="font-bold">Phone</h3>
              <p className="text-gray-500">+91 98765 43210</p>
            </div>
          </div>

          <div className="flex gap-4 items-center">
            <MapPin className="text-purple-600" size={28} />
            <div>
              <h3 className="font-bold">Location</h3>
              <p className="text-gray-500">Jaipur, Rajasthan, India</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-50 p-6 md:p-8 rounded-2xl space-y-5"
        >
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="w-full p-4 rounded-lg border border-gray-200 outline-none focus:border-purple-600"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className="w-full p-4 rounded-lg border border-gray-200 outline-none focus:border-purple-600"
          />

          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject"
            required
            className="w-full p-4 rounded-lg border border-gray-200 outline-none focus:border-purple-600"
          />

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message"
            rows="5"
            required
            className="w-full p-4 rounded-lg border border-gray-200 outline-none focus:border-purple-600"
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-full hover:bg-purple-700 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
