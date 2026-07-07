import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";

const Favorites = () => {
  const favoriteItems = useSelector((state) => state.favorites.items);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 min-h-[calc(100vh-80px)]">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Your Favorites</h2>
        <span className="bg-pink-100 text-pink-800 text-sm font-semibold px-4 py-1.5 rounded-full">
          {favoriteItems.length} {favoriteItems.length === 1 ? 'Item' : 'Items'}
        </span>
      </div>

      {favoriteItems.length === 0 ? (
        <div className="text-center py-24 bg-slate-50 rounded-3xl border border-slate-100 shadow-sm">
          <div className="w-24 h-24 bg-pink-100 text-pink-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">No favorites yet</h3>
          <p className="text-slate-500 max-w-md mx-auto text-lg">Start exploring our products and click the heart icon to save your favorite items here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {favoriteItems.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
