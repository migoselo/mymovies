
import axios from "axios";

export const API_URL = "http://localhost:3001";

export const getProducts = async () => {
	const response = await axios.get(`${API_URL}/products`);
	return response.data;
};

export const getProductById = async (id) => {
	const response = await axios.get(`${API_URL}/products/${id}`);
	return response.data;
};

// Cart APIs
export const getCart = async () => {
	const response = await axios.get(`${API_URL}/keranjangs`);
	return response.data;
};

export const addToCart = async (cartItem) => {
	const response = await axios.post(`${API_URL}/keranjangs`, cartItem);
	return response.data;
};

export const updateCartItem = async (id, cartItem) => {
	const response = await axios.put(`${API_URL}/keranjangs/${id}`, cartItem);
	return response.data;
};

export const removeFromCart = async (id) => {
	const response = await axios.delete(`${API_URL}/keranjangs/${id}`);
	return response.data;
};

// Order APIs
export const createOrder = async (orderData) => {
	const response = await axios.post(`${API_URL}/pesanans`, orderData);
	return response.data;
};

export const getOrders = async () => {
	const response = await axios.get(`${API_URL}/pesanans`);
	return response.data;
};

export const clearCart = async () => {
	const items = await getCart();
	for (const item of items) {
		await removeFromCart(item.id);
	}
};

