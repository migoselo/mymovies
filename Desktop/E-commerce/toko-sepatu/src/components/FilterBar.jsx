import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FilterBar({
  selectedSize = "",
  setSelectedSize = () => {},
  selectedCategories = [],
  setSelectedCategories = () => {},
  minPrice = "",
  setMinPrice = () => {},
  maxPrice = "",
  setMaxPrice = () => {}
}) {
  const [openColor, setOpenColor] = useState(false);
  const [openSize, setOpenSize] = useState(true);
  const [openPrice, setOpenPrice] = useState(true);
  const [openCategory, setOpenCategory] = useState(true);

  const sizes = [37, 38, 39, 40, 41, 42, 43];

  const categories = [
    "Adidas",
    "Nike",
    "New Balance",
    "Puma"
  ];

  return (
    <aside className="w-72 p-6 border-r bg-white min-h-screen">
      <h2 className="text-xl font-semibold mb-6">Filter</h2>

      {/* SIZE */}
      <div className="border-b pb-4 mb-4">
        <button
          onClick={() => setOpenSize(!openSize)}
          className="flex justify-between items-center w-full font-medium"
        >
          Size
          {openSize ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {openSize && (
          <div className="grid grid-cols-4 gap-3 mt-4">
            {sizes.map((size, index) => (
              <button
                key={index}
                className={`border rounded-xl py-2 text-sm transition ${
                  selectedSize === size
                    ? 'bg-black text-white border-black'
                    : 'hover:border-black hover:bg-gray-50'
                }`}
                onClick={() => setSelectedSize(selectedSize === size ? "" : size)}
              >
                {size}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* PRICE RANGE */}
      <div className="border-b pb-4 mb-4">
        <button
          onClick={() => setOpenPrice(!openPrice)}
          className="flex justify-between items-center w-full font-medium"
        >
          Price Range
          {openPrice ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {openPrice && (
          <div className="mt-4">
            <div className="flex gap-3 mb-4">
              <input
                type="number"
                placeholder="Rp Minimum"
                className="border rounded-xl px-3 py-2 w-full text-sm"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
              <input
                type="number"
                placeholder="Rp Maximum"
                className="border rounded-xl px-3 py-2 w-full text-sm"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>

            <input
              type="range"
              className="w-full black-600"
              min="0"
              max="5000000"
            />
          </div>
        )}
      </div>

      {/* CATEGORY */}
      <div>
        <button
          onClick={() => setOpenCategory(!openCategory)}
          className="flex justify-between items-center w-full font-medium"
        >
          Category
          {openCategory ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {openCategory && (
          <div className="mt-4 space-y-3">
            {categories.map((cat, index) => (
              <label key={index} className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => {
                    if (selectedCategories.includes(cat)) {
                      setSelectedCategories(selectedCategories.filter(c => c !== cat));
                    } else {
                      setSelectedCategories([...selectedCategories, cat]);
                    }
                  }}
                />
                {cat}
              </label>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}