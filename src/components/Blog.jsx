import React, { useState } from 'react';
import './Blog.css';

export default function Blog() {
    // Dynamic State tracking which article is expanded
    const [expandedArticles, setExpandedArticles] = useState({});

    const toggleArticle = (id, e) => {
        e.preventDefault();
        setExpandedArticles(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const articles = [
        {
            id: 'a1',
            category: 'Tendințe Nunți 2026',
            title: 'Candy Bar-ul Interactiv: Experiențe imersive pentru invitați',
            date: '12 Mai 2026',
            img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
            excerpt: 'Anul 2026 aduce sfârșitul bufetelor clasice statice. Cuplurile moderne optează pentru stații de deserturi unde cofetarii asamblează mini-tarte sau flambează bezele în fața invitaților...',
            fullText: 'Pe lângă aspectul spectaculos, stațiile interactive permit o personalizare la minut. Invitații își pot alege toppingurile preferate (sos de fistic cald, praline crocante, fructe liofilizate) deasupra unui mousse aerat. Acest concept transformă simpla servire a desertului într-un moment de socializare și spectacol live, extrem de apreciat și distribuit pe rețelele de socializare.'
        },
        {
            id: 'a2',
            category: 'Design & Estetică',
            title: 'Torturile Minimaliste cu texturi perlate și arome botanice',
            date: '02 Mai 2026',
            img: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80',
            excerpt: 'Sezonul acesta se pune accent pe eleganța subtilă: torturi albe sau în nuanțe pastelate acoperite cu praf perlat comestibil, decorate minimalist cu flori uscate și arome inedite...',
            fullText: 'În interior, gusturile devin mult mai sofisticate și îndrăznețe. Renunțăm la clasica vanilie în favoarea unor blaturi infuzate cu busuioc, creme fine de lavandă și ganache de ciocolată albă cu ceai Matcha sau bergamotă. Această fuziune botanică oferă o experiență senzorială completă, echilibrând perfect dulceața naturală cu note proaspete și aromate.'
        },
        {
            id: 'a3',
            category: 'Stil de Viață',
            title: 'Deserturile „Guilt-Free”: Fără zahăr rafinat, gust 100% intens',
            date: '20 Apr 2026',
            img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
            excerpt: 'O altă cerință majoră la evenimentele din 2026 este includerea opțiunilor incluzive. Am dezvoltat o gamă de prăjituri îndulcite natural, ideale pentru diete speciale...',
            fullText: 'Folosim extracte din stevia, sirop pur de arțar, eritritol și pastă fină de curmale pentru a oferi aceeași textură catifelată și un gust la fel de savuros. Făinurile de migdale și cocos înlocuiesc grâul, transformând aceste capodopere dulci în opțiuni sigure pentru persoanele cu intoleranță la gluten sau atenție sporită la indicele glicemic.'
        }
    ];

    return (
        <section class="blog-section">
            <div class="section-header">
                <h2>Blogul Delicia & Tendințe</h2>
                <p>Descoperă ce se poartă la nunțile din sezonul 2026 și citește articolele noastre detaliate</p>
            </div>

            <div class="blog-grid">
                {articles.map(art => {
                    const isExpanded = !!expandedArticles[art.id];
                    return (
                        <article class="blog-card" key={art.id}>
                            <div class="blog-img-wrapper">
                                <img src={art.img} alt={art.title} class="blog-img" />
                                <span class="blog-date">{art.date}</span>
                            </div>

                            <div class="blog-content">
                                <span class="blog-category">{art.category}</span>
                                <h3>{art.title}</h3>
                                
                                <p class="article-text">
                                    {art.excerpt}
                                </p>

                                {/* Dynamically expandable full text block */}
                                {isExpanded && (
                                    <div class="article-full-text">
                                        <p>{art.fullText}</p>
                                    </div>
                                )}
                                
                                <button 
                                    class="expand-toggle-btn" 
                                    onClick={(e) => toggleArticle(art.id, e)}
                                >
                                    {isExpanded ? (
                                        <>Ascunde textul <i class="fa-solid fa-chevron-up"></i></>
                                    ) : (
                                        <>Citește mai mult <i class="fa-solid fa-chevron-down"></i></>
                                    )}
                                </button>
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}
