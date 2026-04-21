import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  const handleGoToHome = () => {
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <div className="px-6 py-20 max-w-6xl mx-auto">

    
        <div className="text-center mb-24">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Welcome to the Future of <span className="text-indigo-500">Shopping</span>
          </h1>

          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto mb-10">
            We bring you a carefully curated selection of premium products designed 
            to elevate your everyday experience. Innovation, quality, and performance 
            come together in one seamless platform built just for you.
          </p>

          <button onClick={handleGoToHome}
            className="px-10 py-4 text-lg bg-indigo-600 hover:bg-indigo-700 rounded-xl font-semibold transition-all duration-300 hover:scale-105">
            Explore Our Products
          </button>
        </div>

       
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-3xl font-semibold mb-4">
              Why Choose Us?
            </h2>
            <p className="text-white/70 leading-relaxed mb-6">
              Our mission is to redefine the way you shop online. 
              We focus on delivering exceptional quality while maintaining 
              a smooth and intuitive experience. Every product is carefully 
              selected to meet high standards of reliability and performance.
            </p>
            <p className="text-white/60 leading-relaxed">
              With a commitment to customer satisfaction and innovation, 
              we continuously evolve to bring you the best marketplace 
              experience possible.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold mb-4 text-indigo-400">
              Our Core Values
            </h3>
            <ul className="space-y-3 text-white/70">
              <li> Quality without compromise</li>
              <li> Innovation at every step</li>
              <li> Secure and seamless shopping</li>
              <li> Customer-first mindset</li>
              <li> Reliable and fast delivery</li>
            </ul>
          </div>
        </div>

      
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold mb-6">
            What Makes Us Different
          </h2>
          <p className="text-white/70 max-w-3xl mx-auto mb-12">
            We combine cutting-edge technology with a user-centered approach 
            to create a platform that feels effortless and powerful at the same time.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:scale-105 transition">
              <h3 className="text-xl font-semibold mb-3 text-indigo-400">
                Smart Design
              </h3>
              <p className="text-white/60">
                A clean, modern interface crafted for speed and simplicity.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:scale-105 transition">
              <h3 className="text-xl font-semibold mb-3 text-indigo-400">
                Premium Quality
              </h3>
              <p className="text-white/60">
                Products selected to meet the highest standards in the market.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:scale-105 transition">
              <h3 className="text-xl font-semibold mb-3 text-indigo-400">
                Trusted Platform
              </h3>
              <p className="text-white/60">
                Secure transactions and a reliable shopping experience.
              </p>
            </div>
          </div>
        </div>

        
        <div className="text-center mt-20">
          <h2 className="text-3xl font-semibold mb-6">
            Ready to Get Started?
          </h2>
          <button onClick={handleGoToHome}
            className="px-12 py-5 text-xl bg-indigo-600 hover:bg-indigo-700 rounded-2xl font-bold transition-all duration-300 hover:scale-105">
            Start Shopping Now
          </button>
        </div>

      </div>
    </div>
  );
}