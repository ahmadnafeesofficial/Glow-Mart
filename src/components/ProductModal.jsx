import { FaStar } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addToCartAsync } from "../features/cart/CartSlice";
import toast from "react-hot-toast";

function ProductModal({ open, setOpen, product }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const isInCart = product ? cartItems.some((item) => item.id === product.id) : false;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">

      <div className="w-full max-w-3xl rounded-2xl bg-white p-6 shadow-xl">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <img
              src={product.thumbnail}
              alt={product.title}
              className="h-72 w-full rounded-xl object-cover"
            />

            {product.images && product.images.length > 1 && (
              <div className="mt-3 flex gap-2">
                {product.images.slice(0, 4).map((img, i) => (
                  <img key={i} src={img} alt={`${product.title}-${i}`} className="h-16 w-24 rounded-md object-cover" />
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="mt-1 text-2xl font-bold">
              {product.title}
            </h2>

            <p className="mt-2 text-gray-600">
              {product.description}
            </p>

            <div className="mt-4 flex items-center gap-4 text-sm text-gray-700">
              <div className="flex items-center gap-2">
                <FaStar className="text-yellow-400" />
                <span>{product.rating}</span>
              </div>

              <div className="capitalize">
                {product.brand} • {product.category}
              </div>

              <div className={product.stock > 0 ? 'text-emerald-600' : 'text-red-600'}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">

              <div>
                <div className="text-3xl font-bold text-indigo-600">${product.price}</div>
                {product.discountPercentage ? (
                  <div className="text-sm text-red-600">Discount: {product.discountPercentage}%</div>
                ) : null}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={async () => {
                    const result = await dispatch(addToCartAsync(product));
                    if (result.meta.requestStatus === 'fulfilled') {
                      toast.success("Product added to cart");
                    } else {
                      toast.error("Failed to add to cart");
                    }
                  }}
                  className={`rounded-lg ${product.stock > 0 && !isInCart ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-gray-300 text-gray-700 cursor-not-allowed'} px-5 py-2`}
                  disabled={product.stock <= 0 || isInCart}
                >
                  {isInCart ? 'In Cart' : 'Add to Cart'}
                </button>

                <button onClick={() => setOpen(false)} className="rounded-lg border px-5 py-2">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default ProductModal;