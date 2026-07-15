import { useState } from "react";
import ProductModal from "./ProductModal";
import Loader from "./Loader";
import { FaEye, FaShoppingCart, FaStar, FaHeart, FaRegHeart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addToCartAsync } from "../features/cart/CartSlice";
import { toggleFavoriteAsync } from "../features/favorites/FavoriteSlice";
import toast from "react-hot-toast";

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const favoriteItems = useSelector(state => state.favorites.items);
  const isInCart = cartItems.some(item => item.id === product.id);
  const isFav = favoriteItems.some(item => item.id === product.id);
  const [open, setOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <>
      <div className="overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group">

        <div className="relative">
       
          <div className="absolute left-3 top-3 z-10">
            {product.stock > 0 ? (
              <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800">
                In stock
              </span>
            ) : (
              <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-800">
                Out of stock
              </span>
            )}
          </div>

          {product.discountPercentage ? (
            <div className="absolute right-3 top-3 z-10">
              <span className="inline-flex items-center rounded-full bg-red-600 px-3 py-1 text-sm font-semibold text-white">
                -{Math.round(product.discountPercentage)}%
              </span>
            </div>
          ) : null}

          {!imageLoaded && (
            <div className="h-60 w-full flex items-center justify-center bg-gray-100">
              <Loader />
            </div>
          )}

          <img
            src={product.thumbnail}
            alt={product.title}
            onLoad={() => setImageLoaded(true)}
            className={`h-60 w-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          />

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-3">
                <button
                  onClick={() => setOpen(true)}
                  className="rounded-full bg-white/90 p-2 text-gray-700 hover:bg-white"
                  aria-label="View details"
                >
                <FaEye />
              </button>

                <button
                  onClick={async () => {
                    const result = await dispatch(addToCartAsync(product));
                    if (result.meta.requestStatus === 'fulfilled') {
                      toast.success("Product added to cart");
                    } else {
                      toast.error("Failed to add to cart");
                    }
                  }}
                  disabled={isInCart}
                  className={`rounded-full bg-white/90 p-2 text-gray-700 hover:bg-white ${isInCart ? 'opacity-50 cursor-not-allowed' : ''}`}
                  aria-label="Add to cart"
                >
                  <FaShoppingCart />
                </button>
                <button
                  onClick={() => dispatch(toggleFavoriteAsync(product))}
                  className={`rounded-full bg-white/90 p-2 ${isFav ? 'text-red-600' : 'text-gray-700'} hover:bg-white transition-colors duration-200`}
                  aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
                >
                  {isFav ? <FaHeart /> : <FaRegHeart />}
                </button>
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-medium text-gray-800 truncate">{product.title}</h2>
            <span className="text-lg font-bold text-indigo-600">${product.price}</span>
          </div>

          <div className="mt-2 flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <span className="flex items-center text-yellow-500"><FaStar className="mr-1" />{product.rating}</span>
              <span className="text-gray-400">•</span>
              <span className="capitalize">{product.brand}</span>
            </div>
            <div className="text-sm font-medium">
              <span className={product.stock > 0 ? 'text-emerald-600' : 'text-red-600'}>
                {product.stock > 0 ? `${product.stock} left` : 'Unavailable'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <ProductModal open={open} setOpen={setOpen} product={product} />
    </>
  );
}

export default ProductCard;