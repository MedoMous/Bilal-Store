import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { useTheme } from './context/ThemeContext';
import { GlobalStyles } from './styles/GlobalStyles';
import StoreLayout from './components/StoreLayout';
import AdminLayout from './components/admin/AdminLayout';
import Cart from './components/Cart';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import Dashboard from './components/admin/Dashboard';
import ProductManagement from './components/admin/ProductManagement.jsx';

function AppContent() {
    const { theme } = useTheme();
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const addToCart = (product) => {
        const existingItem = cartItems.find(item => item.id === product.id);

        if (existingItem) {
            setCartItems(cartItems.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setCartItems([...cartItems, { ...product, quantity: 1 }]);
        }

        setIsCartOpen(true);
    };

    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            setCartItems(cartItems.map(item =>
                item.id === productId
                    ? { ...item, quantity: newQuantity }
                    : item
            ));
        }
    };

    const removeFromCart = (productId) => {
        setCartItems(cartItems.filter(item => item.id !== productId));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const getTotalItems = () => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    };

    return (
        <StyledThemeProvider theme={theme}>
            <GlobalStyles />

            <Cart
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cartItems={cartItems}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeFromCart}
            />

            <Routes>
                {/* STORE ROUTES - With Navbar & Footer */}
                <Route
                    element={
                        <StoreLayout
                            cartItemsCount={getTotalItems()}
                            onCartClick={() => setIsCartOpen(true)}
                        />
                    }
                >
                    <Route path="/" element={<Home onAddToCart={addToCart} />} />
                    <Route path="/products" element={<Products onAddToCart={addToCart} />} />
                    <Route path="/product/:id" element={<ProductDetail onAddToCart={addToCart} />} />
                    <Route path="/checkout" element={<Checkout cartItems={cartItems} onClearCart={clearCart} />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/profile" element={<Profile />} />
                </Route>

                {/* ADMIN ROUTES - Separate Layout (No Store Navbar) */}
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute>
                            <AdminLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<Dashboard />} />
                    <Route path="/admin/productList" element={<ProductManagement />} />
                </Route>
            </Routes>
        </StyledThemeProvider>
    );
}

export default AppContent;