import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getCart, removeFromCart, updateCartItem, createOrder, clearCart } from "../utils/api";
import { Trash2, Plus, Minus } from "lucide-react";

function numberWithCommas(x) {
	return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const ShoppingCart = ({ onCartUpdate }) => {
	const navigate = useNavigate();
	const [cartItems, setCartItems] = useState([]);
	const [loading, setLoading] = useState(true);
	const [processing, setProcessing] = useState(false);

	useEffect(() => {
		loadCart();
	}, []);

	const loadCart = async () => {
		try {
			const items = await getCart();
			setCartItems(items);
			setLoading(false);
		} catch (error) {
			console.error("Error loading cart:", error);
			setLoading(false);
		}
	};

	const handleRemove = async (id) => {
		try {
			await removeFromCart(id);
			setCartItems(cartItems.filter(item => item.id !== id));
			if (onCartUpdate) onCartUpdate();
		} catch (error) {
			console.error("Error removing item:", error);
			alert("Gagal menghapus item");
		}
	};

	const handleQuantityChange = async (item, newQuantity) => {
		if (newQuantity < 1) return;

		try {
			const updatedItem = { ...item, quantity: newQuantity };
			await updateCartItem(item.id, updatedItem);
			
			const updatedCart = cartItems.map(i => 
				i.id === item.id ? updatedItem : i
			);
			setCartItems(updatedCart);
			if (onCartUpdate) onCartUpdate();
		} catch (error) {
			console.error("Error updating quantity:", error);
			alert("Gagal mengupdate quantity");
		}
	};

	const handleCheckout = async () => {
		if (cartItems.length === 0) {
			alert("Keranjang Anda kosong");
			return;
		}

		setProcessing(true);
		try {
			// Create order
			const order = {
				id: `ORD-${Date.now()}`,
				items: cartItems,
				totalPrice: cartItems.reduce((sum, item) => sum + (item.harga * item.quantity), 0),
				status: "Diproses",
				createdAt: new Date().toISOString()
			};

			await createOrder(order);

			// Clear cart
			await clearCart();

			// Update navbar
			if (onCartUpdate) onCartUpdate();

			// Navigate to confirmation page
			navigate("/order-confirmation", { state: { orderData: order } });
		} catch (error) {
			console.error("Error creating order:", error);
			alert("Gagal membuat pesanan. Silakan coba lagi.");
		} finally {
			setProcessing(false);
		}
	};

	const totalPrice = cartItems.reduce((sum, item) => sum + (item.harga * item.quantity), 0);
	const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

	if (loading) return <div className="text-center py-12">Loading...</div>;

	return (
		<div className="bg-white">
			<div className="mx-auto max-w-4xl px-8 py-8">
				{/* Header */}
				<div className="mb-8">
					<h1 className="text-3xl font-bold text-gray-900">Keranjang Belanja</h1>
					<p className="text-gray-600 mt-2">{totalItems} item</p>
				</div>

				{cartItems.length > 0 ? (
					<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
						{/* Cart Items */}
						<div className="lg:col-span-2">
							<div className="space-y-4">
								{cartItems.map((item) => (
									<div
										key={item.id}
										className="flex gap-4 border rounded-lg p-4 hover:shadow-md transition"
									>
										{/* Product Image */}
										<div className="w-20 h-20 flex-shrink-0">
											<img
												src={
													item.gambar.startsWith('http')
														? item.gambar
														: `/assets/images/${item.brand.toLowerCase()}/${item.gambar}`
												}
												alt={item.nama}
												className="w-full h-full object-cover rounded"
											/>
										</div>

										{/* Product Info */}
										<div className="flex-grow">
											<h3 className="font-semibold text-gray-900">{item.nama}</h3>
											<p className="text-sm text-gray-600">{item.brand}</p>
											<p className="text-sm text-gray-600">Ukuran: {item.size}</p>
											<p className="font-semibold text-gray-900 mt-1">
												Rp. {numberWithCommas(item.harga)}
											</p>
										</div>

										{/* Quantity Controls */}
										<div className="flex flex-col items-center justify-between">
											<div className="flex items-center gap-2 border rounded-lg">
												<button
													onClick={() => handleQuantityChange(item, item.quantity - 1)}
													className="p-1 hover:bg-gray-100 transition"
												>
													<Minus size={16} />
												</button>
												<input
													type="number"
													value={item.quantity}
													onChange={(e) => handleQuantityChange(item, parseInt(e.target.value) || 1)}
													className="w-12 text-center border-none outline-none"
													min="1"
												/>
												<button
													onClick={() => handleQuantityChange(item, item.quantity + 1)}
													className="p-1 hover:bg-gray-100 transition"
												>
													<Plus size={16} />
												</button>
											</div>

											{/* Delete Button */}
											<button
												onClick={() => handleRemove(item.id)}
												className="text-red-600 hover:text-red-800 transition mt-2"
											>
												<Trash2 size={18} />
											</button>
										</div>

										{/* Subtotal */}
										<div className="text-right flex flex-col justify-center">
											<p className="text-sm text-gray-600">Subtotal</p>
											<p className="font-bold text-gray-900">
												Rp. {numberWithCommas(item.harga * item.quantity)}
											</p>
										</div>
									</div>
								))}
							</div>
						</div>

						{/* Summary */}
						<div className="lg:col-span-1">
							<div className="bg-gray-50 rounded-lg p-6 sticky top-20">
								<h3 className="text-lg font-semibold text-gray-900 mb-4">Ringkasan Pesanan</h3>

								<div className="space-y-3 border-b pb-4 mb-4">
									<div className="flex justify-between text-gray-600">
										<span>Subtotal ({totalItems} item)</span>
										<span>Rp. {numberWithCommas(totalPrice)}</span>
									</div>
									<div className="flex justify-between text-gray-600">
										<span>Pengiriman</span>
										<span>Gratis</span>
									</div>
								</div>

								<div className="flex justify-between items-center mb-6">
									<span className="text-lg font-semibold text-gray-900">Total</span>
									<span className="text-2xl font-bold text-gray-900">
										Rp. {numberWithCommas(totalPrice)}
									</span>
								</div>

								<button 
									className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition mb-3 disabled:bg-gray-400" 
									onClick={handleCheckout} 
									disabled={processing || cartItems.length === 0}
								>
									{processing ? "Memproses..." : "Lanjut ke Pembayaran"}
								</button>

								<Link
									to="/browseall"
									className="block text-center text-gray-600 hover:text-gray-900 transition py-2 border border-gray-300 rounded-lg"
								>
									Lanjut Belanja
								</Link>
							</div>
						</div>
					</div>
				) : (
					<div className="text-center py-12">
						<p className="text-gray-500 text-lg mb-4">Keranjang Anda kosong</p>
						<Link
							to="/browseall"
							className="inline-block bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
						>
							Mulai Belanja
						</Link>
					</div>
				)}
			</div>
		</div>
	);
};

export default ShoppingCart;
