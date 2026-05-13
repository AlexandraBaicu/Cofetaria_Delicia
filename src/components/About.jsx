import React from 'react';
import './About.css';

export default function About() {
    return (
        <section class="about-section">
            <div class="section-header">
                <h2>Povestea și Istoricul Delicia</h2>
                <p>O călătorie guvernată de pasiune, măiestrie artizanală și respect pentru ingredientele naturale</p>
            </div>

            <div class="about-container">
                <div class="about-text">
                    <h3>Obiectul de Activitate</h3>
                    <p><strong>Cofetăria Delicia</strong> are ca obiect principal de activitate producția artizanală și comercializarea de produse de cofetărie și patiserie premium: torturi personalizate pentru evenimente, ecleruri gourmet, macarons asortate și concepte complete de Candy Bar.</p>
                    <p>Ne adresăm atât clienților rezidențiali aflați în căutarea unor gusturi rafinate pentru ocazii speciale, cât și segmentului corporate pentru lansări și recepții de înaltă ținută.</p>
                    
                    {/* Added Beautiful Highlight Image inside About to answer user request */}
                    <div class="about-highlight-img-box">
                        <img 
                            src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80" 
                            alt="Atelierul de cofetărie Delicia" 
                            class="about-side-img" 
                        />
                        <div class="img-badge-overlay">
                            <span>Calitate Superioară Garantată</span>
                        </div>
                    </div>

                    <div class="stats-row">
                        <div class="stat-item">
                            <span class="stat-number">2016</span>
                            <span class="stat-label">Anul Înființării</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-number">100%</span>
                            <span class="stat-label">Ingrediente Naturale</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-number">3</span>
                            <span class="stat-label">Laboratoare Proprii</span>
                        </div>
                    </div>
                </div>

                {/* History Timeline */}
                <div class="history-wrapper">
                    <h3><i class="fa-solid fa-scroll history-icon"></i> Repere Istorice</h3>
                    
                    <div class="timeline">
                        <div class="timeline-item">
                            <div class="timeline-year">2016</div>
                            <div class="timeline-content">
                                <h4>Inceputurile Artizanale</h4>
                                <p>S-a deschis primul laborator de familie, din dorința de a oferi comunității deserturi autentice, preparate exclusiv cu unt pur, ouă proaspete și ciocolată veritabilă, fără premixuri sau conservanți.</p>
                            </div>
                        </div>

                        <div class="timeline-item">
                            <div class="timeline-year">2020</div>
                            <div class="timeline-content">
                                <h4>Divizia de Evenimente</h4>
                                <p>Lansarea serviciului premium de Candy Bar și integrarea transportului frigorific autorizat pentru nunți și petreceri private în toată regiunea.</p>
                            </div>
                        </div>

                        <div class="timeline-item">
                            <div class="timeline-year">2026</div>
                            <div class="timeline-content">
                                <h4>Digitalizarea & Comenzi Online</h4>
                                <p>Implementarea unei aplicații web complet dinamice pentru preluarea instantanee a comenzilor și interconectarea activă cu publicul prin rețelele de socializare.</p>
                            </div>
                        </div>
                    </div>

                    <div class="history-footer-quote">
                        <p>„Secretul gustului nostru stă în răbdare și respectul necondiționat față de rețetele autentice.”</p>
                        <span>— Maistru Cofetar, Delicia</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
