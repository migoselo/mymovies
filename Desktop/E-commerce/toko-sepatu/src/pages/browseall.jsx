import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../utils/api";
import FilterBar from "../components/FilterBar";

function numberWithCommas(x) {
	return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const BrowseAll = () => {
	const [products, setProducts] = useState([]);
	const [filteredProducts, setFilteredProducts] = useState([]);
	const [selectedSize, setSelectedSize] = useState("");
	const [selectedCategories, setSelectedCategories] = useState([]);
	const [minPrice, setMinPrice] = useState("");
	const [maxPrice, setMaxPrice] = useState("");

	useEffect(() => {
		getProducts().then(data => {
			setProducts(data);
		});
	}, []);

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
					{/* Breadcrumb */}
					<div className="text-sm text-gray-500 mb-2">
						<span className="text-green-600 font-medium">Home</span> / Product
					</div>
					{/* Judul Produk */}
					<div className="flex items-end gap-8 mb-6">
						<h2 className="text-2xl font-bold tracking-tight text-gray-900">Semua Produk</h2>
					</div>
				<div className="flex">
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
					<div className="flex-1 pl-8">
						<div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
							{filteredProducts.map((product) => (
								<Link key={product.id} to={`/product/${product.id}`} className="group relative hover:no-underline">
									<img
										alt={product.nama}
										src={
											product.gambar.startsWith('http')
												? product.gambar
												: `/assets/images/${product.brand.toLowerCase()}/${product.gambar}`
										}
										className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80"
									/>
									<div className="mt-4">
										<h3 className="text-base text-gray-700 font-medium">
											{product.nama}
										</h3>
										<p className="mt-1 text-sm text-gray-500">Rp. {numberWithCommas(product.harga)}</p>
									</div>
								</Link>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default BrowseAll;
