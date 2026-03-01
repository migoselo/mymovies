import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CheckCircle } from "lucide-react";

function numberWithCommas(x) {
	return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const OrderConfirmation = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const [order, setOrder] = useState(null);

	useEffect(() => {
		const orderData = location.state?.orderData;
		if (!orderData) {
			navigate("/");
			return;
		}
		setOrder(orderData);
	}, [location, navigate]);

	if (!order) return null;

	return (
		<div className="bg-white">
			<div className="mx-auto max-w-2xl px-8 py-16">
				{/* Success Message */}
				<div className="text-center mb-8">
					<div className="flex justify-center mb-4">
						<CheckCircle size={64} className="text-green-600" />
					</div>
					<h1 className="text-3xl font-bold text-gray-900 mb-2">
						Pesanan Berhasil Dibuat!
					</h1>
					<p className="text-gray-600">
						Terima kasih telah berbelanja bersama kami. Pesanan Anda sedang diproses.
					</p>
				</div>

				{/* Order Details */}
				<div className="bg-gray-50 rounded-lg p-6 mb-8">
					<div className="grid grid-cols-2 gap-6">
						<div>
							<p className="text-sm text-gray-600">Nomor Pesanan</p>
							<p className="text-xl font-bold text-gray-900">{order.id}</p>
						</div>
						<div>
							<p className="text-sm text-gray-600">Tanggal Pesanan</p>
							<p className="text-xl font-bold text-gray-900">
								{new Date(order.createdAt).toLocaleDateString("id-ID")}
							</p>
						</div>
						<div>
							<p className="text-sm text-gray-600">Status</p>
							<p className="text-xl font-bold text-green-600">Diproses</p>
						</div>
						<div>
							<p className="text-sm text-gray-600">Total Pembayaran</p>
							<p className="text-xl font-bold text-gray-900">
								Rp. {numberWithCommas(order.totalPrice)}
							</p>
						</div>
					</div>
				</div>

				{/* Order Items */}
				<div className="mb-8">
					<h2 className="text-lg font-semibold text-gray-900 mb-4">Detail Pesanan</h2>
					<div className="space-y-4">
						{order.items.map((item, index) => (
							<div key={index} className="flex justify-between items-center border-b pb-4">
								<div>
									<p className="font-medium text-gray-900">{item.nama}</p>
									<p className="text-sm text-gray-600">
										Ukuran: {item.size} | Qty: {item.quantity}
									</p>
								</div>
								<p className="font-medium text-gray-900">
									Rp. {numberWithCommas(item.harga * item.quantity)}
								</p>
							</div>
						))}
					</div>
				</div>

				{/* Contact Info */}
				<div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
					<p className="text-sm text-gray-600 mb-2">
						<strong>Informasi Pengiriman:</strong>
					</p>
					<p className="text-sm text-gray-600">
						Pesanan Anda akan segera diproses dan dikirim. Anda akan menerima email
						konfirmasi dengan nomor resi pengiriman.
					</p>
				</div>

				{/* Action Buttons */}
				<div className="flex gap-4">
					<button
						onClick={() => navigate("/")}
						className="flex-1 bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
					>
						Kembali ke Beranda
					</button>
					<button
						onClick={() => navigate("/browseall")}
						className="flex-1 border-2 border-black text-black py-3 rounded-lg font-semibold hover:bg-gray-50 transition"
					>
						Lanjut Belanja
					</button>
				</div>
			</div>
		</div>
	);
};

export default OrderConfirmation;
