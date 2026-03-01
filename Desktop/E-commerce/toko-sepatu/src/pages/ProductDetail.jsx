import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById, getCart, addToCart, updateCartItem } from "../utils/api";
import { ChevronLeft, ShoppingCart, Plus, Minus } from "lucide-react";

function numberWithCommas(x) {
	return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const ProductDetail = ({ onCartUpdate }) => {
	const { id } = useParams();
	const navigate = useNavigate();
	const [product, setProduct] = useState(null);
	const [quantity, setQuantity] = useState(1);
	const [selectedSize, setSelectedSize] = useState("");
	const [loading, setLoading] = useState(true);
	const [adding, setAdding] = useState(false);

	useEffect(() => {
		getProductById(id).then(data => {
			setProduct(data);
			if (data.sizes && data.sizes.length > 0) {
				setSelectedSize(data.sizes[0].toString());
			}
			setLoading(false);
		});
	}, [id]);

	const handleAddToCart = async () => {
		if (!selectedSize) {
			alert("Pilih ukuran terlebih dahulu");
			return;
		}

		setAdding(true);
		try {
			const cartItems = await getCart();
			
			// Check if item with same product and size already exists
			const existingItem = cartItems.find(
				item => item.productId === product.id && item.size === selectedSize
			);

			if (existingItem) {
				// Update quantity
				await updateCartItem(existingItem.id, {
					...existingItem,
					quantity: existingItem.quantity + quantity
				});
			} else {
				// Add new item
				await addToCart({
					productId: product.id,
					nama: product.nama,
					harga: product.harga,
					gambar: product.gambar,
					brand: product.brand,
					size: selectedSize,
					quantity: quantity
				});
			}

			alert("Produk ditambahkan ke keranjang!");
			setQuantity(1);
			// Call parent callback to update navbar cart count
			if (onCartUpdate) onCartUpdate();
		} catch (error) {
			console.error("Error adding to cart:", error);
			alert("Gagal menambahkan ke keranjang");
		} finally {
			setAdding(false);
		}
	};

	if (loading) return <div className="text-center py-12">Loading...</div>;

	if (!product) return <div className="text-center py-12">Product not found</div>;

	return (
		<div className="bg-white">
			<div className="mx-auto max-w-4xl px-8 py-8">
				{/* Back Button */}
				<button
					onClick={() => navigate(-1)}
					className="flex items-center gap-2 text-gray-600 hover:text-black mb-6 transition"
				>
					<ChevronLeft size={20} />
					Kembali
				</button>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					{/* Product Image */}
					<div>
						<img
							src={
								product.gambar.startsWith('http')
									? product.gambar
									: `/assets/images/${product.brand.toLowerCase()}/${product.gambar}`
							}
							alt={product.nama}
							className="w-full rounded-lg bg-gray-100 object-cover"
						/>
					</div>

					{/* Product Info */}
					<div>
						<div className="mb-4">
							<span className="text-sm text-gray-500">{product.brand}</span>
							<h1 className="text-3xl font-bold text-gray-900 mt-2">{product.nama}</h1>
						</div>

						{/* Price */}
						<div className="mb-6">
							<p className="text-2xl font-bold text-gray-900">
								Rp. {numberWithCommas(product.harga)}
							</p>
						</div>

						{/* Stock */}
						<div className="mb-6">
							<p className="text-sm">
								<span className={product.stock > 0 ? "text-green-600" : "text-red-600"}>
									{product.stock > 0 ? `Stok tersedia: ${product.stock}` : "Stok habis"}
								</span>
							</p>
						</div>

						{/* Size Selection */}
						<div className="mb-6">
							<label className="block text-sm font-medium text-gray-700 mb-3">
								Pilih Ukuran
							</label>
							<div className="grid grid-cols-4 gap-3">
								{product.sizes && product.sizes.map((size) => (
									<button
										key={size}
										onClick={() => setSelectedSize(size.toString())}
										className={`border rounded-lg py-2 text-sm font-medium transition ${
											selectedSize === size.toString()
												? 'bg-black text-white border-black'
												: 'border-gray-300 hover:border-black'
										}`}
									>
										{size}
									</button>
								))}
							</div>
						</div>

						{/* Quantity */}
						<div className="mb-6">
							<label className="block text-sm font-medium text-gray-700 mb-3">
								Jumlah
							</label>
							<div className="flex items-center gap-3">
								<button
									onClick={() => setQuantity(Math.max(1, quantity - 1))}
									className="border border-gray-300 rounded-lg p-2 hover:border-black transition"
									disabled={quantity === 1}
								>
									<Minus size={18} />
								</button>
								<input
									type="number"
									value={quantity}
									onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
									className="border border-gray-300 rounded-lg px-3 py-2 w-16 text-center outline-none"
									min="1"
									max={product.stock}
								/>
								<button
									onClick={() => setQuantity(quantity + 1)}
									className="border border-gray-300 rounded-lg p-2 hover:border-black transition"
									disabled={quantity >= product.stock}
								>
									<Plus size={18} />
								</button>
							</div>
						</div>

						{/* Add to Cart Button */}
						<button
							onClick={handleAddToCart}
							disabled={adding || product.stock === 0}
							className="w-full bg-black text-white py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 transition disabled:bg-gray-400"
						>
							<ShoppingCart size={20} />
							{adding ? "Menambahkan..." : "Tambah ke Keranjang"}
						</button>

						{/* Product Details */}
						<div className="mt-8 pt-8 border-t">
							<h3 className="text-lg font-semibold text-gray-900 mb-4">Detail Produk</h3>
							<ul className="space-y-2 text-sm text-gray-600">
								<li><strong>Brand:</strong> {product.brand}</li>
								<li><strong>Kode:</strong> {product.kode}</li>
								<li><strong>Kategori:</strong> {product.brand}</li>
								<li><strong>Gender:</strong> {product.gender}</li>
								<li><strong>Stok:</strong> {product.stock} unit</li>
							</ul>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProductDetail;
