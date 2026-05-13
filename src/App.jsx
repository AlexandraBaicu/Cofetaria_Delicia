import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './components/About';
import ProductsMenu from './components/ProductsMenu';
import Campaign from './components/Campaign';
import Blog from './components/Blog';
import SurveyFeedback from './components/SurveyFeedback';
import CartDrawer from './components/CartDrawer';
import './App.css';

export default function App() {
    const [activeTab, setActiveTab] = useState('acasa');
    
    // Dynamic Global Cart State
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Dynamic Global Toast State
    const [toast, setToast] = useState({ visible: false, message: '' });

    const showToast = (message) => {
        setToast({ visible: true, message });
        setTimeout(() => {
            setToast((prev) => ({ ...prev, visible: false }));
        }, 3500);
    };

    const handleAddToCart = (product) => {
        setCartItems((prevItems) => {
            const existingItem = prevItems.find(item => item.id === product.id);
            if (existingItem) {
                return prevItems.map(item => 
                    item.id === product.id 
                        ? { ...item, quantity: item.quantity + 1 } 
                        : item
                );
            } else {
                return [...prevItems, { ...product, quantity: 1 }];
            }
        });
        
        showToast(`Ai adăugat "${product.name}" în coșul de cumpărături!`);
    };

    const handleRemoveFromCart = (productId) => {
        setCartItems((prevItems) => prevItems.filter(item => item.id !== productId));
        showToast('Produsul a fost șters din coș.');
    };

    const handleClearCart = () => {
        setCartItems([]);
    };

    const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    // Dynamic Tab Rendering Logic
    const renderContent = () => {
        switch (activeTab) {
            case 'acasa':
                return <Hero setActiveTab={setActiveTab} />;
            case 'despre':
                return <About />;
            case 'produse':
                return <ProductsMenu onAddToCart={handleAddToCart} />;
            case 'campanie':
                return <Campaign />;
            case 'blog':
                return <Blog />;
            case 'satisfactie':
                return <SurveyFeedback onShowToast={showToast} />;
            default:
                return <Hero setActiveTab={setActiveTab} />;
        }
    };

    return (
        <div class="app-container">
            <Header 
                activeTab={activeTab} 
                setActiveTab={setActiveTab} 
                cartCount={totalCartCount}
                setIsCartOpen={setIsCartOpen}
            />

            <main class="main-content-area">
                {renderContent()}
            </main>

            <Footer setActiveTab={setActiveTab} />

            {/* Dynamic Live Shopping Cart Drawer */}
            <CartDrawer 
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cartItems={cartItems}
                onRemoveItem={handleRemoveFromCart}
                onClearCart={handleClearCart}
                onShowToast={showToast}
            />

            {/* Global Dynamic Toast Notification */}
            <div class={`toast-alert ${toast.visible ? 'show-toast' : ''}`}>
                <i class="fa-solid fa-circle-check"></i>
                <span>{toast.message}</span>
            </div>
        </div>
    );
}
