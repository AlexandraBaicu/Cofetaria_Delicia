import React from 'react';
import './Campaign.css';

export default function Campaign() {
    return (
        <section class="campaign-section">
            <div class="section-header">
                <h2>Promovare Online</h2>
               
            </div>

            <div class="campaign-layout">
                {/* Audio Element Details */}
                <div class="campaign-info-box">
                   
                    {/* Audio Element cu surse multiple universale pentru compatibilitate absolută */}
                    <div class="media-wrapper audio-wrapper">
                        
                       
                       <video width="100%" height="auto" controls className="promo-video">
    
    <source src="/video.mp4" type="video/mp4" />
    Browserul dumneavoastră nu suportă redarea elementelor video HTML5.
</video>
                    </div>

                    
                </div>

                
                <div class="social-showcase">
                    <h3>Rețele de Socializare</h3>
                  
                    <div class="social-pages-mockups">
                        {/* Facebook Page Mockup */}
                        <div class="social-mockup fb-mockup">
                            <div class="social-mockup-header">
                                <div class="page-meta">
                                    <i class="fa-brands fa-facebook fb-icon"></i>
                                    <div>
                                        <strong>Cofetăria Delicia - Pagina Oficială</strong>
                                        
                                    </div>
                                </div>
                                {/* Adăugați linkul personal de Facebook mai jos înlocuind #link_propriu_facebook */}
                                <a href="https://www.facebook.com/profile.php?id=61589826055213" target="_blank" rel="noreferrer" class="btn-visit fb-btn">
                                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Vizitează Pagina
                                </a>
                            </div>
                            
                            
                        </div>

                        {/* Instagram Page Mockup */}
                        <div class="social-mockup insta-mockup">
                            <div class="social-mockup-header">
                                <div class="page-meta">
                                    <i class="fa-brands fa-instagram insta-icon"></i>
                                    <div>
                                        <strong>cofetaria.delicia</strong>
                                        
                                    </div>
                                </div>
                                {/* Adăugați linkul personal de Instagram mai jos înlocuind #link_propriu_instagram */}
                                <a href="https://www.instagram.com/cofetaria.delicia/" target="_blank" rel="noreferrer" class="btn-visit insta-btn">
                                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Vizitează Profilul
                                </a>
                            </div>

                            
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
