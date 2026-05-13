import React, { useState } from 'react';
import './ProductsMenu.css';

export default function ProductsMenu({ onAddToCart }) {
    const [selectedCategory, setSelectedCategory] = useState('toate');

    // Meniu cu surse de imagini locale garantate
    const products = [
        {
            id: 'p1',
            name: 'Tort Mousse Ciocolată & Fructe',
            category: 'torturi',
            desc: 'Blat umed de cacao, mousse fin din ciocolată belgiană neagră, inserție crocantă și jeleu proaspăt de zmeură și mure.',
            price: 210,
            unit: 'kg',
            img: '/chocolate_cake.png',
            tag: 'Best Seller'
        },
        {
            id: 'p2',
            name: 'Tort Roz Nupțial Velvet',
            category: 'torturi',
            desc: 'Blat catifelat infuzat cu vanilie de Madagascar, straturi generoase de cremă fină de mascarpone și decor romantic din perle comestibile.',
            price: 240,
            unit: 'kg',
            img: '/pink_velvet_cake.png',
            tag: 'Premium'
        },
        {
            id: 'p3',
            name: 'Set Ecleruri Gourmet (6 buc)',
            category: 'ecleruri',
            desc: 'Aluat opărit fin, umpluturi generoase de cremă de fistic, caramel sărat cu unt și zmeură parfumată cu apă de trandafiri.',
            price: 95,
            unit: 'set',
            img: '/eclairs.png',
            tag: 'Noutate'
        },
        {
            id: 'p4',
            name: 'Ecleruri de Lux cu Fistic și Trandafiri',
            category: 'ecleruri',
            desc: 'Ediție limitată cu glazură oglindă roz, presărată cu fistic crud mărunțit și petale uscate de trandafiri de Damasc.',
            price: 110,
            unit: 'set',
            img: '/eclairs.png',
            tag: 'Gourmet'
        },
        {
            id: 'p5',
            name: 'Piramidă Macarons Asortate',
            category: 'macarons',
            desc: 'Pachete cadou sau piramide pentru evenimente cu macarons fine pe bază de făină de migdale, ganache cremos și arome variate.',
            price: 140,
            unit: 'cutie',
            img: '/macarons.png',
            tag: 'Recomandare'
        },
        {
            id: 'p6',
            name: 'Macarons cu Zmeură și Mentă (12 buc)',
            category: 'macarons',
            desc: 'Cochilii crocante la exterior și moi la interior, umplute cu ganache fin de ciocolată albă infuzată cu mentă proaspătă și mijloc de zmeură.',
            price: 85,
            unit: 'cutie',
            img: '/macarons.png',
            tag: 'Delicatesă'
        }
    ];

    const filteredProducts = selectedCategory === 'toate' 
        ? products 
        : products.filter(p => p.category === selectedCategory);

    return (
        <section class="products-section">
            <div class="section-header">
                <h2>Creațiile Noastre Premium</h2>
                <p>Selecția celor mai apreciate deserturi din laboratorul Delicia</p>
            </div>

            {/* Dynamic Filter Tabs */}
            <div class="filter-tabs">
                <button 
                    class={`filter-btn ${selectedCategory === 'toate' ? 'active-filter' : ''}`}
                    onClick={() => setSelectedCategory('toate')}
                >
                    Toate
                </button>
                <button 
                    class={`filter-btn ${selectedCategory === 'torturi' ? 'active-filter' : ''}`}
                    onClick={() => setSelectedCategory('torturi')}
                >
                    Torturi
                </button>
                <button 
                    class={`filter-btn ${selectedCategory === 'ecleruri' ? 'active-filter' : ''}`}
                    onClick={() => setSelectedCategory('ecleruri')}
                >
                    Ecleruri Gourmet
                </button>
                <button 
                    class={`filter-btn ${selectedCategory === 'macarons' ? 'active-filter' : ''}`}
                    onClick={() => setSelectedCategory('macarons')}
                >
                    Macarons
                </button>
            </div>

            {/* Dynamic Products Grid */}
            <div class="products-grid">
                {filteredProducts.map(product => (
                    <div class="product-card" key={product.id}>
                        <div class="product-img-wrapper">
                            <img src={product.img} alt={product.name} class="product-img" />
                            {product.tag && <span class="product-tag">{product.tag}</span>}
                        </div>
                        
                        <div class="product-info">
                            <h3>{product.name}</h3>
                            <p>{product.desc}</p>
                            
                            <div class="product-footer">
                                <span class="price">{product.price} RON / {product.unit}</span>
                                <button 
                                    class="btn-order" 
                                    onClick={() => onAddToCart(product)}
                                >
                                    <i class="fa-solid fa-cart-plus"></i> Adaugă în coș
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
