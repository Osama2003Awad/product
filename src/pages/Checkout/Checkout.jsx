import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Checkout() {
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.1;
  const shipping = 15;
  const total = subtotal + tax + shipping;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      navigate("/home");
      return;
    }

    navigate("/payment");
  };

  return (
    <div className="max-w-7xl mx-auto py-16 px-6 grid lg:grid-cols-3 gap-12">

   
      <form onSubmit={handleSubmit}
        className="lg:col-span-2 bg-slate-900 p-10 rounded-3xl border border-white/10 space-y-8 shadow-lg">
        <h2 className="text-3xl font-bold">Checkout</h2>

        <input required name="name"
          placeholder="Full Name" onChange={handleChange}
          className="w-full p-4 rounded-xl bg-slate-800 border border-white/10 focus:ring-2 focus:ring-indigo-500 outline-none"/>

        <input required type="email" name="email"
          placeholder="Email Address" onChange={handleChange}
          className="w-full p-4 rounded-xl bg-slate-800 border border-white/10 focus:ring-2 focus:ring-indigo-500 outline-none"/>

        <button type="submit"
          className="w-full bg-indigo-600 py-4 rounded-xl hover:bg-indigo-700 text-lg transition">
          Proceed to Payment (${total.toFixed(2)})
        </button>
      </form>

    
      <div className="bg-slate-900 p-8 rounded-3xl border border-white/10 h-fit sticky top-20 space-y-6 shadow-lg">
        <h3 className="text-2xl font-semibold">Order Summary</h3>

        {cartItems.map((item) => (
          <div key={item.id} className="flex justify-between">
            <span>
              {item.title} × {item.quantity}
            </span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}

        <hr className="border-white/10" />

        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>Tax (10%)</span>
          <span>${tax.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>Shipping</span>
          <span>${shipping}</span>
        </div>

        <div className="flex justify-between font-bold text-lg text-indigo-400">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}