import { useDispatch } from "react-redux";
import { removeFromCartAsync } from "../features/cart/CartSlice";
import toast from "react-hot-toast/headless";

const CartedProduct = ({ p }) => {
  const dispatch = useDispatch();
  
  return (
    <div className="flex bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300 group">
      <div className="h-32 w-32 bg-slate-50 flex-shrink-0">
        <img
          src={p.thumbnail}
          alt={p.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="p-4 flex flex-col justify-between flex-grow">
        <div className="flex justify-between items-start">
          <div>
            <h2
              className="text-lg font-bold text-slate-800 line-clamp-1"
              title={p.title}
            >
              {p.title}
            </h2>
            <p className="text-sm text-slate-500 capitalize mt-1">{p.brand}</p>
          </div>
          <button
            onClick={() => {
            
              dispatch(removeFromCartAsync(p.id));
              
            }}
            className="text-slate-400 hover:text-red-500 transition-colors p-1"
            title="Remove from cart"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>

        <div className="flex items-center justify-between mt-4">
          <p className="text-xl font-bold text-indigo-600">${p.price}</p>
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              p.stock > 0
                ? "bg-emerald-100 text-emerald-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {p.stock > 0 ? "In Stock" : "Out of Stock"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CartedProduct;