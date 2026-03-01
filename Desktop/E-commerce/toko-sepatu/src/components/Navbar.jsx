import { Search, User, ShoppingCart, Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";


const Navbar = ({ cartCount, searchQuery, setSearchQuery }) => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="bg-white text-black sticky top-0 z-50 shadow-sm border-b">
      <div className="flex items-center justify-between px-4 md:px-12 py-4 md:py-5">
        {/* Logo + Search */}
        <div className="flex items-center gap-4 md:gap-10">
          <Link to="/" className="text-2xl font-bold tracking-wide hover:text-gray-700 transition">
            CACTED
          </Link>
          <form onSubmit={handleSearch} className="hidden md:flex w-60 md:w-96 border">
            <button type="submit" className="bg-black text-white w-12 flex items-center justify-center hover:bg-gray-800">
              <Search size={22} />
            </button>
            <input
              type="text"
              placeholder="Cari produk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 outline-none text-sm"
            />
          </form>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-12 text-sm font-semibold">
          <Link to="/browseall" className="hover:text-gray-500">BROWSE ALL</Link>
          <Link to="/pria" className="hover:text-gray-500">PRIA</Link>
          <Link to="/wanita" className="hover:text-gray-500">WANITA</Link>
          <div className="relative group">
            <button className="hover:text-gray-500 focus:outline-none">BRANDS</button>
            <div className="absolute left-0 mt-2 w-40 bg-white border rounded shadow-lg opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity duration-200 z-50">
              <Link to="/brand/adidas" className="block px-4 py-2 hover:bg-gray-100">ADIDAS</Link>
              <Link to="/brand/puma" className="block px-4 py-2 hover:bg-gray-100">PUMA</Link>
              <Link to="/brand/new%20balance" className="block px-4 py-2 hover:bg-gray-100">NEW BALANCE</Link>
              <Link to="/brand/nike" className="block px-4 py-2 hover:bg-gray-100">NIKE</Link>
            </div>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Icons */}
        <div className="flex items-center gap-4 md:gap-6">
          <User className="cursor-pointer hover:text-gray-500" />
          <Link to="/cart" className="relative cursor-pointer hover:text-gray-500 transition">
            <ShoppingCart />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-sm px-4 py-4 space-y-2">
          <form onSubmit={handleSearch} className="flex w-full border mb-4">
            <button type="submit" className="bg-black text-white w-12 flex items-center justify-center hover:bg-gray-800">
              <Search size={22} />
            </button>
            <input
              type="text"
              placeholder="Cari produk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 outline-none text-sm"
            />
          </form>
          <Link to="/browseall" className="block py-2 px-2 hover:bg-gray-100 rounded" onClick={() => setMenuOpen(false)}>BROWSE ALL</Link>
          <Link to="/pria" className="block py-2 px-2 hover:bg-gray-100 rounded" onClick={() => setMenuOpen(false)}>PRIA</Link>
          <Link to="/wanita" className="block py-2 px-2 hover:bg-gray-100 rounded" onClick={() => setMenuOpen(false)}>WANITA</Link>
          <div className="border-t pt-2">
            <span className="block text-xs text-gray-500 mb-1">BRANDS</span>
            <Link to="/brand/adidas" className="block py-2 px-2 hover:bg-gray-100 rounded" onClick={() => setMenuOpen(false)}>ADIDAS</Link>
            <Link to="/brand/puma" className="block py-2 px-2 hover:bg-gray-100 rounded" onClick={() => setMenuOpen(false)}>PUMA</Link>
            <Link to="/brand/new%20balance" className="block py-2 px-2 hover:bg-gray-100 rounded" onClick={() => setMenuOpen(false)}>NEW BALANCE</Link>
            <Link to="/brand/nike" className="block py-2 px-2 hover:bg-gray-100 rounded" onClick={() => setMenuOpen(false)}>NIKE</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;