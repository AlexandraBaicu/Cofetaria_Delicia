import React from 'react';
import './Footer.css';

export default function Footer({ setActiveTab }) {
    const handleLinkClick = (e, tabId) => {
        e.preventDefault();
        setActiveTab(tabId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer class="footer">
            <div class="footer-container">
                <div class="footer-col">
                    <h4>Cofetăria Delicia</h4>
                    <p>Arta gustului desăvârșit, preparat cu pasiune și ingrediente pur naturale. Livrare sigură cu transport frigorific direct la locația evenimentului dumneavoastră.</p>
                </div>

                {/* Explicit Contact & Address Block Requested by User */}
                <div class="footer-col contact-col">
                    <h4>Detalii de Contact</h4>
                    <div class="contact-details-footer">
                        <p>
                            <i class="fa-solid fa-phone"></i> <strong>Telefon:</strong> <a href="tel:+40722123456">+40 722 123 456</a>
                        </p>
                        <p>
                            <i class="fa-solid fa-envelope"></i> <strong>E-mail:</strong> <a href="mailto:contact@cofetariadelicia.ro">contact@cofetariadelicia.ro</a>
                        </p>
                        <p>
                            <i class="fa-solid fa-location-dot"></i> <strong>Adresă:</strong> Str. Primăverii nr. 45
                        </p>
                        <p class="locality">
                            <strong>Localitate:</strong> Sector 1, București, România
                        </p>
                        <p class="schedule">
                            <i class="fa-solid fa-clock"></i> <strong>Program:</strong> Luni - Sâmbătă: 08:00 - 20:00
                        </p>
                    </div>
                </div>

                <div class="footer-col">
                    <h4>Legături Rapide</h4>
                    <div class="footer-links">
                        <a href="#acasa" onClick={(e) => handleLinkClick(e, 'acasa')}>Acasă</a>
                        <a href="#produse" onClick={(e) => handleLinkClick(e, 'produse')}>Meniu Produse</a>
                        <a href="#campanie" onClick={(e) => handleLinkClick(e, 'campanie')}>Promovare </a>
                        <a href="#satisfactie" onClick={(e) => handleLinkClick(e, 'satisfactie')}>Chestionare & Feedback</a>
                    </div>
                </div>
            </div>

            <div class="footer-bottom">
                <p>&copy; 2026 Cofetăria Delicia SRL. Proiect realizat pentru disciplina Rețele de socializare. Toate drepturile rezervate.</p>
            </div>
        </footer>
    );
}
