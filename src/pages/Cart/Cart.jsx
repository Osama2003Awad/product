import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
  } = useCart();

  const navigate = useNavigate();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-3xl font-semibold mb-4">Your Cart is Empty 🛒</h2>
        <p className="text-gray-400 mb-6">
          Looks like you haven't added anything yet.
        </p>

        <button onClick={() => navigate("/home")}
          className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg transition">
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold">Shopping Cart</h1>

      <div className="space-y-6">
        {cartItems.map((item) => (
          <div key={item.id}
            className="flex gap-6 bg-slate-900 p-6 rounded-2xl border border-white/10 shadow-lg">
            <img src={item.thumbnail} alt={item.title}
              className="w-32 h-32 object-cover rounded-xl"/>

            <div className="flex flex-col justify-between flex-1">
              <div>
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="text-gray-400 mt-1">${item.price} per item</p>
              </div>

              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center bg-slate-800 rounded-lg overflow-hidden">
                  <button onClick={() => decreaseQty(item.id)}
                    className="px-3 py-1 hover:bg-slate-700">
                    −
                  </button>
                  <span className="px-4">{item.quantity}</span>
                  <button onClick={() => increaseQty(item.id)}
                    className="px-3 py-1 hover:bg-slate-700">
                    +
                  </button>
                </div>

                <button onClick={() => removeFromCart(item.id)}
                  className="text-red-400 hover:text-red-500">
                  Remove
                </button>
              </div>
            </div>

            <div className="text-lg font-semibold text-indigo-400">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl border border-white/10 shadow-lg">
        <h2 className="text-xl font-semibold mb-6">Order Summary</h2>

        <div className="flex justify-between mb-4">
          <span>Total Items</span>
          <span>{cartItems.length}</span>
        </div>

        <div className="flex justify-between mb-6 text-lg font-bold">
          <span>Total Price</span>
          <span className="text-indigo-400">${total.toFixed(2)}</span>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <button onClick={() => navigate("/checkout")}
            className="bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg transition flex-1">
            Proceed to Checkout
          </button>

          <button onClick={() => {
              clearCart();
              navigate("/home");
            }}
            className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-lg transition flex-1">
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}