import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProducts } from "../utils/api";
import FilterBar from "../components/FilterBar";

const Brand = () => {
	const { brand } = useParams();
	const [products, setProducts] = useState([]);
	const [filteredProducts, setFilteredProducts] = useState([]);
	const [selectedSize, setSelectedSize] = useState("");
	const [selectedCategories, setSelectedCategories] = useState([]);
	const [minPrice, setMinPrice] = useState("");
	const [maxPrice, setMaxPrice] = useState("");
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchProducts = async () => {
			setLoading(true);
			try {
				const allProducts = await getProducts();
				// Filter products by brand (case-insensitive)
				const filtered = allProducts.filter(
					(p) => p.brand.toLowerCase() === brand?.toLowerCase()
				);
				setProducts(filtered);
			} catch (err) {
				setProducts([]);
			}
			setLoading(false);
		};
		fetchProducts();
	}, [brand]);

	useEffect(() => {
		let result = [...products];
		if (selectedSize) {
			result = result.filter(p => p.sizes && p.sizes.includes(Number(selectedSize)));
		}
		if (selectedCategories.length > 0) {
			result = result.filter(p => selectedCategories.includes(p.brand));
		}
		if (minPrice) {
			result = result.filter(p => p.harga >= Number(minPrice));
		}
		if (maxPrice) {
			result = result.filter(p => p.harga <= Number(maxPrice));
		}
		setFilteredProducts(result);
	}, [products, selectedSize, selectedCategories, minPrice, maxPrice]);

	return (
    <div className="bg-white">
    	<div className="mx-auto max-w-full px-8 py-8 sm:py-12">

      {/* Layout */}
      <div className="flex">

        {/* LEFT FILTER */}
        <div className="flex-none w-72">
          <FilterBar
            selectedSize={selectedSize}
            setSelectedSize={setSelectedSize}
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
            minPrice={minPrice}
            setMinPrice={setMinPrice}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
          />
        </div>

        {/* RIGHT PRODUCT */}
        <div className="flex-1 pl-8">
          {loading ? (
            <p>Loading...</p>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map((product) => (
                <Link key={product.id} to={`/product/${product.id}`} className="group hover:no-underline">

                  <div className="overflow-hidden rounded-xl bg-gray-100">
                    <img
                      src={
                        product.gambar.startsWith("http")
                          ? product.gambar
                          : `/assets/images/${product.brand.toLowerCase()}/${product.gambar}`
                      }
                      alt={product.nama}
                      className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>

                  <div className="mt-4">
                    <h3 className="text-base font-medium text-gray-800">
                      {product.nama}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Rp {product.harga.toLocaleString()}
                    </p>
                  </div>

                </Link>
              ))}
            </div>
          ) : (
            <p>No products found for this brand.</p>
          )}
        </div>

      </div>
    </div>
  </div>
	);
};

export default Brand;
