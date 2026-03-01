import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Slider from "./components/Slider";
import Recommended from "./components/bestseller";
import Brand from "./pages/brand";
import BrowseAll from "./pages/browseall";
import Pria from "./pages/pria";
import Wanita from "./pages/wanita";
import SearchResults from "./pages/SearchResults";
import ProductDetail from "./pages/ProductDetail";
import ShoppingCart from "./pages/ShoppingCart";
import OrderConfirmation from "./pages/OrderConfirmation";
import { getCart } from "./utils/api";


function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    loadCartCount();
  }, []);

  const loadCartCount = async () => {
    try {
      const items = await getCart();
      const count = items.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(count);
    } catch (error) {
      console.error("Error loading cart:", error);
    }
  };

  const handleCartUpdate = async () => {
    await loadCartCount();
  };

  return (
    <Router>
      <div className="App">
        <Navbar cartCount={cartCount} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <Routes>
          <Route path="/" element={
            <>
              <Slider />
              <Recommended />
            </>
          } />
          <Route path="/search" element={<SearchResults searchQuery={searchQuery} />} />
          <Route path="/product/:id" element={<ProductDetail onCartUpdate={handleCartUpdate} />} />
          <Route path="/cart" element={<ShoppingCart onCartUpdate={handleCartUpdate} />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/brand/:brand" element={<Brand />} />
          <Route path="/browseall" element={<BrowseAll />} />
          <Route path="/pria" element={<Pria />} />
          <Route path="/wanita" element={<Wanita />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
