export default function About() {
  return (
    <div className="max-w-6xl mx-auto py-16 px-6 space-y-20">

  
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold tracking-tight">
          About products
        </h1>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
          products is a modern e-commerce platform built with clean architecture,
          scalable design, and user-focused experience.
          We aim to deliver premium quality products with seamless browsing.
        </p>
      </div>

   
      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-slate-900 p-8 rounded-3xl border border-white/10 shadow-lg hover:border-indigo-500/40 transition">
          <h3 className="text-xl font-semibold mb-4">Our Mission</h3>
          <p className="text-gray-400">
            To provide a smooth and premium shopping experience
            powered by modern technology and intuitive design.
          </p>
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl border border-white/10 shadow-lg hover:border-indigo-500/40 transition">
          <h3 className="text-xl font-semibold mb-4">Our Vision</h3>
          <p className="text-gray-400">
            To become a scalable e-commerce solution that balances
            performance, simplicity, and innovation.
          </p>
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl border border-white/10 shadow-lg hover:border-indigo-500/40 transition">
          <h3 className="text-xl font-semibold mb-4">Our Values</h3>
          <p className="text-gray-400">
            Quality, transparency, user-first thinking,
            and continuous improvement in every detail.
          </p>
        </div>

      </div>

     
      <div className="bg-slate-900 p-10 rounded-3xl border border-white/10 shadow-lg">

        <div className="grid md:grid-cols-3 gap-8 text-center">

          <div>
            <h2 className="text-4xl font-bold text-indigo-500">500+</h2>
            <p className="text-gray-400 mt-2">Products Available</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-indigo-500">1K+</h2>
            <p className="text-gray-400 mt-2">Happy Customers</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-indigo-500">24/7</h2>
            <p className="text-gray-400 mt-2">Customer Support</p>
          </div>

        </div>

      </div>

    </div>
  );
}