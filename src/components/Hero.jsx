import React from 'react';
import './Hero.css';

export default function Hero({ setActiveTab }) {
    const handleActionClick = (tabId) => {
        setActiveTab(tabId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <section class="hero-section">
            <div class="hero-container">
                <div class="hero-bg">
                    {/* Imagine locală servită static, garantată 100% fără blocaje de rețea */}
                    <img 
                        src="/hero_banner.png" 
                        alt="Tort Artizanal Premium de Evenimente" 
                        class="hero-image" 
                    />
                    <div class="hero-overlay"></div>
                </div>

                <div class="hero-content">
                    <span class="badge">Ingrediente 100% Naturale</span>
                    <h1>Tort Artizanal Premium<br />de Evenimente</h1>
                    <p>Fiecare prăjitură este o capodoperă creată manual cu pasiune, unt pur, ciocolată belgiană și fructe proaspete. Transformăm momentele tale speciale în amintiri dulci de neuitat.</p>
                    
                    <div class="hero-buttons">
                        <button class="btn btn-primary" onClick={() => handleActionClick('produse')}>
                            Descoperă Meniul
                        </button>
                        <button class="btn btn-secondary" onClick={() => handleActionClick('campanie')}>
                            Campania Noastră
                        </button>
                    </div>
                </div>
            </div>

            {/* Quick Features */}
            <div class="features-grid">
                <div class="feature-card">
                    <i class="fa-solid fa-leaf feature-icon"></i>
                    <h3>100% Artizanal</h3>
                    <p>Fără aditivi sau premixuri, respectăm rețetele clasice și autentice.</p>
                </div>
                <div class="feature-card">
                    <i class="fa-solid fa-truck-fast feature-icon"></i>
                    <h3>Livrare Sigură</h3>
                    <p>Transport frigorific specializat direct la locația evenimentului tău.</p>
                </div>
                <div class="feature-card">
                    <i class="fa-solid fa-heart feature-icon"></i>
                    <h3>Personalizare</h3>
                    <p>Design unicat adaptat tematicii petrecerii sau nunții tale.</p>
                </div>
            </div>

            {/* Gallery Location Added Row */}
            <div class="location-gallery-preview">
                <div class="gallery-header-row">
                    <h3><i class="fa-solid fa-shop"></i> Locația și Laboratorul Nostru</h3>
                    <span>Vizitați-ne pentru degustări private</span>
                </div>
                
                <div class="location-images-grid">
                    <div class="loc-img-wrapper">
                        <img 
                            src="/bakery_interior.png" 
                            alt="Vitrina Cofetăria Delicia" 
                            class="loc-img" 
                        />
                        <span class="loc-caption">Vitrina cu deserturi proaspete</span>
                    </div>
                    <div class="loc-img-wrapper">
                        <img 
                            src="/chocolate_cake.png" 
                            alt="Interior elegant cofetărie" 
                            class="loc-img" 
                        />
                        <span class="loc-caption">Spațiul de servire și degustare</span>
                    </div>
                    <div class="loc-img-wrapper">
                        <img 
                            src="/pink_velvet_cake.png" 
                            alt="Laboratorul artizanal Delicia" 
                            class="loc-img" 
                        />
                        <span class="loc-caption">Atelierul propriu de creație</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
