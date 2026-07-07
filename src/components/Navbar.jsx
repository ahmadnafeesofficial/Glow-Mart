import { NavLink } from "react-router-dom";
import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { useSelector } from "react-redux";

function Navbar() {
  const cartItems = useSelector(state => state.cart.items);
  const favoriteItems = useSelector(state => state.favorites.items);
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-lg border-b border-white/10 shadow-2xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white text-xl font-black shadow-lg group-hover:scale-105 transition-transform duration-300">
              G
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white group-hover:opacity-90 transition-opacity">
                Glow<span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400">Mart</span>
              </h1>
            </div>
          </NavLink>

          <div className="hidden sm:flex sm:items-center sm:space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative px-1 py-2 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? 'text-pink-400'
                      : 'text-slate-300 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-pink-500 to-indigo-500 rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <NavLink to="/favorites" className="relative text-slate-300 hover:text-pink-400 transition-colors duration-300 flex items-center group" aria-label="Favorites">
              <FaHeart className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
              {favoriteItems.length > 0 && (
                <span className="absolute -top-2 -right-2 inline-flex items-center justify-center min-w-[20px] h-[20px] px-1.5 rounded-full bg-pink-500 text-[10px] font-bold text-white shadow-lg shadow-pink-500/40 ring-2 ring-slate-900">
                  {favoriteItems.length}
                </span>
              )}
            </NavLink>

            <NavLink to="/cartItems" className="relative text-slate-300 hover:text-indigo-400 transition-colors duration-300 flex items-center group" aria-label="Cart">
              <FaShoppingCart className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 inline-flex items-center justify-center min-w-[20px] h-[20px] px-1.5 rounded-full bg-indigo-500 text-[10px] font-bold text-white shadow-lg shadow-indigo-500/40 ring-2 ring-slate-900">
                  {cartItems.length}
                </span>
              )}
            </NavLink>

            <div className="sm:hidden">
              <button className="p-2 rounded-lg text-slate-300 hover:bg-white/10 hover:text-white transition-colors duration-200">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
                  <path d="M4 6h16M4 12h16m-16 6h16" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
