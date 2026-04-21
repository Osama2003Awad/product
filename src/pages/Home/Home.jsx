import { useEffect, useState } from "react";
import { getProducts } from "../../services/products.service";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const limit = 8;

  const { addToCart, cartItems } = useCart();
  const navigate = useNavigate();

  const totalPages = Math.ceil(total / limit);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const data = await getProducts({
          limit,
          skip: (currentPage - 1) * limit,
        });

        setProducts(data.products);
        setTotal(data.total);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    fetchProducts();
  }, [currentPage]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-12">

      {/* Hero Section */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Explore Our Collection
        </h1>
        <p className="text-gray-400">
          Browse products and add your favorites to cart.
        </p>
      </section>

      {/* Products Grid */}
      <section className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => {
          const isAdded = cartItems.some(
            (item) => item.id === product.id
          );

          return (
            <div
              key={product.id}
              className="group bg-slate-900 border border-white/5 rounded-2xl overflow-hidden shadow-lg hover:shadow-indigo-500/20 transition duration-300 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute top-3 left-3 bg-indigo-600 text-xs px-2 py-1 rounded-md">
                  ⭐ {product.rating}
                </div>
              </div>

              <div className="p-4 space-y-3">
                <h2 className="font-semibold text-lg line-clamp-1">
                  {product.title}
                </h2>

                <p className="text-gray-400 text-sm line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-indigo-400 font-bold text-lg">
                    ${product.price}
                  </span>

                  <button
                    onClick={() => addToCart(product)}
                    disabled={isAdded}
                    className={`px-3 py-1 rounded-lg text-sm transition ${
                      isAdded
                        ? "bg-green-600 cursor-default"
                        : "bg-indigo-600 hover:bg-indigo-700"
                    }`}
                  >
                    {isAdded ? "✓ Added" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Pagination */}
      <div className="flex justify-center items-center mt-12">
        <div className="flex items-center bg-slate-900 border border-white/10 rounded-full px-3 py-2 gap-2 shadow-lg">

          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
            className="px-3 py-1 rounded-full text-sm transition disabled:opacity-40 hover:bg-white/10"
          >
            ←
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter(
              (page) =>
                page === 1 ||
                page === totalPages ||
                Math.abs(page - currentPage) <= 2
            )
            .map((page, index, array) => (
              <span key={page} className="flex items-center">
                {index > 0 && page - array[index - 1] > 1 && (
                  <span className="px-2 text-gray-500">...</span>
                )}

                <button
                  onClick={() => setCurrentPage(page)}
                  className={`px-4 py-1 rounded-full text-sm transition ${
                    currentPage === page
                      ? "bg-indigo-600 text-white shadow-md"
                      : "hover:bg-white/10 text-gray-300"
                  }`}
                >
                  {page}
                </button>
              </span>
            ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
            className="px-3 py-1 rounded-full text-sm transition disabled:opacity-40 hover:bg-white/10"
          >
            →
          </button>
        </div>
      </div>

      {/* Selected Items Preview */}
      {cartItems.length > 0 && (
        <div className="mt-16 bg-slate-900 p-6 rounded-2xl border border-white/10">
          <h2 className="text-2xl font-semibold mb-6">
            Selected Items ({cartItems.length})
          </h2>

          <div className="space-y-3">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-slate-800 p-3 rounded-lg"
              >
                <span>{item.title}</span>
                <span className="text-indigo-400">
                  ${item.price} × {item.quantity || 1}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate("/cart")}
            className="mt-6 bg-indigo-600 hover:bg-indigo-700 px-6 py-2 rounded-lg transition"
          >
            Show Cart
          </button>
        </div>
      )}

    </div>
  );
}