import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="relative max-w-6xl mx-auto py-16 px-6 space-y-16">

      {/* Header Section */}
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold tracking-tight">
          Let’s Work Together
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Have questions about our products or need assistance?  
          Our team is here to help you.
        </p>
      </div>

      {/* Content Grid */}
      <div className="grid md:grid-cols-2 gap-12 items-start">

        {/* Contact Form */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl">

          <h2 className="text-2xl font-semibold mb-8">
            Send us a message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="block mb-2 text-sm text-gray-400">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-400">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-gray-400">
                Message
              </label>
              <textarea name="message" rows="5"
                value={form.message} onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition resize-none"
                placeholder="Write your message..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02]"
            >
              Send Message
            </button>

          </form>
        </div>

        
        <div className="space-y-6">

          <div className="bg-slate-900 p-6 rounded-2xl border border-white/10 shadow-lg hover:border-indigo-500/40 transition">
            <h3 className="text-lg font-semibold mb-2">Email</h3>
            <p className="text-gray-400">
              support@reactstore.com
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-white/10 shadow-lg hover:border-indigo-500/40 transition">
            <h3 className="text-lg font-semibold mb-2">Phone</h3>
            <p className="text-gray-400">
              +1 234 567 890
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-2xl border border-white/10 shadow-lg hover:border-indigo-500/40 transition">
            <h3 className="text-lg font-semibold mb-2">Location</h3>
            <p className="text-gray-400">
              New York, United States
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}