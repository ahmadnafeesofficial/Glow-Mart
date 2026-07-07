import { useSelector } from "react-redux";
import CartedProduct from "../components/CartedProduct";

const CartedProducts = () => {
  const cartItems = useSelector((state) => state.cart.items);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 min-h-[calc(100vh-80px)]">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Your Cart</h2>
        <span className="bg-indigo-100 text-indigo-800 text-sm font-semibold px-4 py-1.5 rounded-full">
          {cartItems.length} {cartItems.length === 1 ? 'Item' : 'Items'}
        </span>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-24 bg-slate-50 rounded-3xl border border-slate-100 shadow-sm">
          <div className="w-24 h-24 bg-indigo-100 text-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Your cart is empty</h3>
          <p className="text-slate-500 max-w-md mx-auto text-lg">Looks like you haven't added anything yet. Explore our products to find something you'll love!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {cartItems.map((p) => (
                <CartedProduct key={p.id} p={p} />
              ))}
            </div>
          </div>
          <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 shadow-sm h-fit sticky top-28">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h3>
            <div className="space-y-4 mb-6 text-slate-600">
               <div className="flex justify-between">
                 <span>Subtotal</span>
                 <span className="font-semibold text-slate-900">${cartItems.reduce((acc, item) => acc + item.price, 0).toFixed(2)}</span>
               </div>
               <div className="flex justify-between">
                 <span>Shipping</span>
                 <span className="font-semibold text-slate-900">Free</span>
               </div>
               <div className="border-t border-slate-200 pt-4 flex justify-between text-lg font-bold">
                 <span className="text-slate-900">Total</span>
                 <span className="text-indigo-600">${cartItems.reduce((acc, item) => acc + item.price, 0).toFixed(2)}</span>
               </div>
            </div>
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl transition-colors duration-300 shadow-lg shadow-indigo-500/30">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartedProducts;
