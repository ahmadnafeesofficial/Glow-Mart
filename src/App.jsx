import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setCart, clearCart } from "./features/cart/CartSlice";
import { setFavorites } from "./features/favorites/FavoriteSlice";
import { getMe } from "./features/authSlice";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CartedProducts from "./pages/CartedProducts";
import Favorites from "./pages/Favorites";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  // Persist session on mount
  useEffect(() => {
    dispatch(getMe());
  }, [dispatch]);

  // Fetch products list
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setProducts(data.products || []);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Fetch user-specific data when authenticated
  useEffect(() => {
    const fetchUserData = async () => {
      if (user) {
        try {
          const response = await fetch(
            `${import.meta.env.VITE_BACKEND_URL || "http://localhost:3000"}/api/users/data`,
            { credentials: "include" }
          );
          if (response.ok) {
            const data = await response.json();
            dispatch(setCart(data.cart));
            dispatch(setFavorites(data.favorites));
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      } else {
        dispatch(clearCart());
        dispatch(setFavorites([]));
      }
    };
    fetchUserData();
  }, [user, dispatch]);

  return (
    <>
      <Toaster position="bottom-right" />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home products={products} loading={loading} />} />
        <Route path="/products" element={<Products products={products} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/cartItems" element={<CartedProducts />} />
          <Route path="/favorites" element={<Favorites />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
