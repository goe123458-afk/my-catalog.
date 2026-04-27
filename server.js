const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 5000;

// Security Middleware
app.use(helmet());
app.use(cors());
app.use(bodyParser.json());

// Rate Limiting (Protection against bot attacks)
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Mock Database
let products = [];
try {
    const data = fs.readFileSync(path.join(__dirname, 'mektepforma_400_products (1).json'), 'utf8');
    products = JSON.parse(data);
} catch (err) {
    console.log("No products file found, using generator in frontend");
}

// Routes
app.get('/api/products', (req, res) => {
    res.json(products);
});

app.post('/api/auth/login', (req, res) => {
    const { email, password, recaptchaToken } = req.body;
    
    // Placeholder for ReCAPTCHA v3 verification
    // if(!recaptchaToken) return res.status(400).json({success:false, message: "Bot detected"});

    if (email === 'admin@bmc.kz' && password === 'admin123') {
        res.json({ success: true, token: 'mock-jwt-token', user: { name: 'Admin', email } });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

app.post('/api/orders', (req, res) => {
    const order = req.body;
    const orderId = 'ORD-' + Date.now();
    
    console.log("Saving Order:", orderId);
    
    // Save to orders.json for persistence
    let orders = [];
    try {
        if(fs.existsSync('orders.json')) orders = JSON.parse(fs.readFileSync('orders.json'));
        orders.push({ orderId, ...order });
        fs.writeFileSync('orders.json', JSON.stringify(orders, null, 2));
    } catch(e) { console.error("Order save error", e); }

    // Placeholder for PDF Invoice Generation & Email Notification
    console.log(`Generating PDF Invoice for ${orderId}...`);
    console.log(`Sending confirmation email to ${order.customer.email}...`);

    res.json({ success: true, orderId });
});

// Search API (Live Search)
app.get('/api/search', (req, res) => {
    const query = req.query.q.toLowerCase();
    const results = products.filter(p => p.name.toLowerCase().includes(query)).slice(0, 5);
    res.json(results);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
