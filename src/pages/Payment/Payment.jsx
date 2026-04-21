import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Payment() {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();
  const [method, setMethod] = useState("card");
  const [success, setSuccess] = useState(false);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.1;
  const shipping = 15;
  const total = subtotal + tax + shipping;

  const handlePayment = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      return navigate("/home");
    }

    setSuccess(true);

    setTimeout(() => {
      clearCart();
      navigate("/home");
    }, 2500);
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] space-y-6">
        <div className="text-6xl text-green-500">✓</div>
        <h2 className="text-3xl font-semibold">Payment Completed!</h2>
        <p className="text-gray-400">Redirecting to home...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-16 px-6 grid lg:grid-cols-2 gap-12">
     
      <form onSubmit={handlePayment}
        className="bg-slate-900 p-10 rounded-3xl border border-white/10 shadow-lg space-y-8">
        <h2 className="text-3xl font-bold">Payment Method</h2>

        
        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" value="card"
             checked={method === "card"}
              onChange={() => setMethod("card")}/>
            Credit Card
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="cod"
              checked={method === "cod"}
              onChange={() => setMethod("cod")}
            />
            Cash on Delivery
          </label>
        </div>


        {method === "card" && (
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 rounded-2xl text-white space-y-4">
            <input required
              placeholder="Card Number"
              className="w-full bg-transparent border-b border-white/40 p-2 outline-none"/>
            <div className="flex gap-4">
              <input
                required
                placeholder="MM/YY"
                className="flex-1 bg-transparent border-b border-white/40 p-2 outline-none"
              />
              <input required placeholder="CVV"
                className="flex-1 bg-transparent border-b border-white/40 p-2 outline-none"/>
            </div>
          </div>
        )}

        <button type="submit"
          className="w-full bg-indigo-600 py-4 rounded-xl hover:bg-indigo-700 text-lg transition">
          Pay ${total.toFixed(2)}
        </button>
      </form>

     
      <div className="bg-slate-900 p-8 rounded-3xl border border-white/10 shadow-lg space-y-6">
        <h3 className="text-2xl font-semibold">Order Summary</h3>

        {cartItems.map((item) => (
          <div key={item.id} className="flex justify-between">
            <span>
              {item.title} × {item.quantity}
            </span>
            <span>
              ${(item.price * item.quantity).toFixed(2)}
            </span>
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