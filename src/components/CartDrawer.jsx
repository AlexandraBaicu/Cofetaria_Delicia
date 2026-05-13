import React, { useState } from 'react';
import './CartDrawer.css';

export default function CartDrawer({ isOpen, onClose, cartItems, onRemoveItem, onClearCart, onShowToast }) {
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [orderSubmitted, setOrderSubmitted] = useState(false);
    const [checkoutForm, setCheckoutForm] = useState({
        name: '',
        phone: '',
        email: '',
        details: ''
    });

    const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const handleStartCheckout = () => {
        setIsCheckingOut(true);
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        if (!checkoutForm.name || !checkoutForm.phone || !checkoutForm.email) return;

        setOrderSubmitted(true);
        onShowToast('Comanda a fost înregistrată cu succes!');
        onClearCart();
    };

    const handleResetAndClose = () => {
        setIsCheckingOut(false);
        setOrderSubmitted(false);
        setCheckoutForm({ name: '', phone: '', email: '', details: '' });
        onClose();
    };

    return (
        <div class={`cart-drawer-overlay ${isOpen ? 'open' : ''}`} onClick={handleResetAndClose}>
            <div class="cart-drawer" onClick={(e) => e.stopPropagation()}>
                <div class="cart-header">
                    <h3>
                        <i class="fa-solid fa-cart-shopping"></i> Finalizare Comandă
                    </h3>
                    <button class="close-drawer-btn" onClick={handleResetAndClose}>&times;</button>
                </div>

                <div class="cart-body">
                    {orderSubmitted ? (
                        <div class="success-screen">
                            <div class="success-icon-wrapper">
                                <i class="fa-solid fa-circle-check success-check"></i>
                            </div>
                            <h4>Comandă Trimisă cu Succes!</h4>
                            <p class="success-msg">
                                Vă mulțumim pentru încrederea acordată, <strong>{checkoutForm.name}</strong>!
                            </p>
                            <div class="order-details-summary">
                                <p>Revenim pe e-mail la adresa <strong>{checkoutForm.email}</strong> sau telefonic în cel mai scurt timp pentru confirmarea detaliilor de livrare.</p>
                            </div>
                            <button class="btn btn-primary back-shop-btn" onClick={handleResetAndClose}>
                                Înapoi la Magazin
                            </button>
                        </div>
                    ) : isCheckingOut ? (
                        <div class="checkout-form-container">
                            <button class="btn-back-cart" onClick={() => setIsCheckingOut(false)}>
                                <i class="fa-solid fa-arrow-left"></i> Înapoi la lista de produse
                            </button>
                            
                            <h4>Introduceți Datele de Livrare</h4>
                            <form onSubmit={handleFormSubmit}>
                                <div class="form-group checkout-group">
                                    <label>Nume și Prenume *</label>
                                    <input 
                                        type="text" 
                                        class="form-control" 
                                        placeholder="Ex: Popescu Ion"
                                        value={checkoutForm.name}
                                        onChange={(e) => setCheckoutForm({...checkoutForm, name: e.target.value})}
                                        required 
                                    />
                                </div>

                                <div class="form-group checkout-group">
                                    <label>Număr de Telefon *</label>
                                    <input 
                                        type="tel" 
                                        class="form-control" 
                                        placeholder="Ex: 0722 123 456"
                                        value={checkoutForm.phone}
                                        onChange={(e) => setCheckoutForm({...checkoutForm, phone: e.target.value})}
                                        required 
                                    />
                                </div>

                                <div class="form-group checkout-group">
                                    <label>Adresa de E-mail *</label>
                                    <input 
                                        type="email" 
                                        class="form-control" 
                                        placeholder="Ex: ion@email.com"
                                        value={checkoutForm.email}
                                        onChange={(e) => setCheckoutForm({...checkoutForm, email: e.target.value})}
                                        required 
                                    />
                                </div>

                                <div class="form-group checkout-group">
                                    <label>Detalii Suplimentare / Adresa de Livrare</label>
                                    <textarea 
                                        class="form-control" 
                                        rows="3" 
                                        placeholder="Data dorită pentru eveniment, adresa exactă sau cerințe speciale..."
                                        value={checkoutForm.details}
                                        onChange={(e) => setCheckoutForm({...checkoutForm, details: e.target.value})}
                                    ></textarea>
                                </div>

                                <div class="checkout-summary-row">
                                    <span>Total de plată:</span>
                                    <strong>{totalPrice} RON</strong>
                                </div>

                                <button type="submit" class="btn btn-primary submit-order-btn">
                                    Confirmă și Trimite Comanda <i class="fa-solid fa-check"></i>
                                </button>
                            </form>
                        </div>
                    ) : cartItems.length === 0 ? (
                        <div class="empty-cart">
                            <i class="fa-solid fa-basket-shopping empty-icon"></i>
                            <p>Coșul dumneavoastră este gol.</p>
                            <span class="empty-hint">Adăugați deserturi delicioase din meniul nostru.</span>
                        </div>
                    ) : (
                        <div class="cart-items-list">
                            {cartItems.map(item => (
                                <div class="cart-item" key={item.id}>
                                    <img src={item.img} alt={item.name} class="cart-item-img" />
                                    
                                    <div class="cart-item-info">
                                        <h4>{item.name}</h4>
                                        <span class="cart-item-qty">Cantitate: <strong>{item.quantity}</strong></span>
                                        <span class="cart-item-price">{item.price * item.quantity} RON</span>
                                    </div>

                                    <button 
                                        class="remove-item-btn" 
                                        onClick={() => onRemoveItem(item.id)}
                                        title="Șterge produsul"
                                    >
                                        <i class="fa-solid fa-trash-can"></i>
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {!orderSubmitted && !isCheckingOut && cartItems.length > 0 && (
                    <div class="cart-footer">
                        <div class="total-summary">
                            <span>Total de plată:</span>
                            <span class="total-price">{totalPrice} RON</span>
                        </div>
                        
                        <button class="btn btn-primary checkout-btn" onClick={handleStartCheckout}>
                            Continuă spre Plată <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
