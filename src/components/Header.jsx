import React, { useState, useEffect } from 'react';
import './Header.css';

export default function Header({ activeTab, setActiveTab, cartCount, setIsCartOpen }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (tabId) => {
        setActiveTab(tabId);
        setMobileMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <header class={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div class="nav-container">
                <a href="#acasa" class="logo" onClick={(e) => { e.preventDefault(); handleNavClick('acasa'); }}>
                    <img 
                        src="/logo_delicia_roz.png" 
                        alt="Logo Delicia" 
                        class="brand-logo-img" 
                    />
                    <span>Cofetăria <strong>Delicia</strong></span>
                </a>

                <div class="nav-right">
                    <button class="cart-trigger-btn" onClick={() => setIsCartOpen(true)} title="Vezi Coșul de Cumpărături">
                        <i class="fa-solid fa-cart-shopping"></i>
                        {cartCount > 0 && <span class="cart-badge">{cartCount}</span>}
                    </button>

                    <button class="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Meniu">
                        <i class={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
                    </button>
                </div>

                <nav class={`nav-links ${mobileMenuOpen ? 'active-menu' : ''}`}>
                    <a href="#acasa" class={`nav-link ${activeTab === 'acasa' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); handleNavClick('acasa'); }}>Acasă</a>
                    <a href="#despre" class={`nav-link ${activeTab === 'despre' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); handleNavClick('despre'); }}>Despre & Istoric</a>
                    <a href="#produse" class={`nav-link ${activeTab === 'produse' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); handleNavClick('produse'); }}>Meniu Produse</a>
                    <a href="#campanie" class={`nav-link ${activeTab === 'campanie' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); handleNavClick('campanie'); }}>Promovare</a>
                    <a href="#blog" class={`nav-link ${activeTab === 'blog' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); handleNavClick('blog'); }}>Blog</a>
                    <a href="#satisfactie" class={`nav-link ${activeTab === 'satisfactie' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); handleNavClick('satisfactie'); }}>Chestionare & Feedback</a>
                </nav>
            </div>
        </header>
    );
}
