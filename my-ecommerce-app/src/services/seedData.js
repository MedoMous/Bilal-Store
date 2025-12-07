import { addProduct } from './productService';

// Sample products to add to your database
const sampleProducts = [
    {
        name: "Wireless Headphones",
        description: "Premium noise-canceling wireless headphones with 30-hour battery life",
        price: 199.99,
        category: "Electronics",
        stock: 50,
        imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        discount: 0
    },
    {
        name: "Smart Watch",
        description: "Fitness tracking smartwatch with heart rate monitor and GPS",
        price: 299.99,
        category: "Electronics",
        stock: 30,
        imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        discount: 10
    },
    {
        name: "Laptop Backpack",
        description: "Durable water-resistant backpack with laptop compartment",
        price: 49.99,
        category: "Accessories",
        stock: 100,
        imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
        discount: 0
    },
    {
        name: "Wireless Mouse",
        description: "Ergonomic wireless mouse with precision tracking",
        price: 29.99,
        category: "Electronics",
        stock: 75,
        imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500",
        discount: 15
    },
    {
        name: "USB-C Hub",
        description: "Multi-port USB-C hub with HDMI, USB 3.0, and SD card reader",
        price: 39.99,
        category: "Electronics",
        stock: 60,
        imageUrl: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500",
        discount: 0
    },
    {
        name: "Portable Charger",
        description: "20000mAh portable power bank with fast charging",
        price: 34.99,
        category: "Electronics",
        stock: 80,
        imageUrl: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500",
        discount: 20
    },
    {
        name: "Bluetooth Speaker",
        description: "Waterproof portable Bluetooth speaker with 12-hour battery",
        price: 79.99,
        category: "Electronics",
        stock: 45,
        imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
        discount: 0
    },
    {
        name: "Phone Case",
        description: "Protective phone case with shock absorption",
        price: 19.99,
        category: "Accessories",
        stock: 150,
        imageUrl: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500",
        discount: 5
    },
    {
        name: "Wireless Keyboard",
        description: "Compact wireless keyboard with backlight",
        price: 69.99,
        category: "Electronics",
        stock: 40,
        imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
        discount: 0
    },
    {
        name: "Webcam HD",
        description: "1080p HD webcam with built-in microphone",
        price: 89.99,
        category: "Electronics",
        stock: 35,
        imageUrl: "https://images.unsplash.com/photo-1585792180666-f7347c490ee2?w=500",
        discount: 12
    }
];

// Function to seed the database with sample products
export const seedDatabase = async () => {
    console.log('Starting to seed database...');

    try {
        const addedProducts = [];

        for (const product of sampleProducts) {
            const result = await addProduct(product);
            addedProducts.push(result);
            console.log(`Added: ${product.name}`);
        }

        console.log(`✅ Successfully added ${addedProducts.length} products!`);
        return addedProducts;
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        throw error;
    }
};

// You can call this function once to populate your database
// Example: seedDatabase();