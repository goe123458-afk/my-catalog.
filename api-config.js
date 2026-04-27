// API Configuration for BMC Sales Platform
const API_BASE_URL = 'http://localhost:5000/api';

const ApiService = {
    async getProducts() {
        try {
            const response = await fetch(`${API_BASE_URL}/products`);
            return await response.json();
        } catch (error) {
            console.error('Error fetching products:', error);
            return [];
        }
    },

    async searchProducts(query) {
        try {
            const response = await fetch(`${API_BASE_URL}/search?q=${query}`);
            return await response.json();
        } catch (error) {
            console.error('Error searching products:', error);
            return [];
        }
    },

    async login(email, password) {
        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            return await response.json();
        } catch (error) {
            console.error('Login error:', error);
            return { success: false };
        }
    },

    async createOrder(orderData) {
        try {
            const response = await fetch(`${API_BASE_URL}/orders`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });
            return await response.json();
        } catch (error) {
            console.error('Order creation error:', error);
            return { success: false };
        }
    }
};

window.ApiService = ApiService;
