import React from 'react';
import './ReportSummary.css';

export default function ReportSummary() {
    return (
        <section class="report-section">
            <div class="referat-header">
                <h2><i class="fa-solid fa-book-open-reader"></i> Elementele Referatului Opțional</h2>
                <p>Ghid de sinteză teoretică și practică pentru documentul MS Word cerut la disciplina <strong>Rețele de socializare</strong></p>
            </div>

            <div class="referat-panels">
                <div class="panel-card">
                    <div class="panel-title">1. Datele Generale ale Afacerii</div>
                    <div class="panel-body">
                        <ul>
                            <li><strong>Denumirea afacerii:</strong> Cofetăria Delicia SRL</li>
                            <li><strong>Obiectul de activitate:</strong> Producție și comercializare de produse de cofetărie artizanale premium.</li>
                            <li><strong>Tema generică a campaniei:</strong> Utilizarea social media pentru promovarea noii divizii de comenzi online și pachete Candy Bar pentru evenimente.</li>
                        </ul>
                    </div>
                </div>

                <div class="panel-card">
                    <div class="panel-title">2. Obiectivele Campaniei & Publicul Țintă</div>
                    <div class="panel-body">
                        <ul>
                            <li><strong>Obiectiv principal:</strong> Creșterea vânzărilor online cu 25% și atragerea de clienți pentru evenimente private în anul 2026.</li>
                            <li><strong>Public țintă (Target):</strong> Femei și bărbați (22-50 ani), mediul urban, venituri medii spre ridicate, utilizatori activi de Facebook și Instagram, interesați de produse sănătoase, premium și estetice.</li>
                        </ul>
                    </div>
                </div>

                <div class="panel-card">
                    <div class="panel-title">3. Arborele de Conținut al Site-ului Web</div>
                    <div class="panel-body">
                        <p>Aplicația web este structurată dinamic pe bază de componente React, facilitând o navigare și actualizare fluidă:</p>
                        <ol>
                            <li><strong>Acasă (Hero):</strong> Bannere atractive, propunere de valoare, USP (Unique Selling Proposition).</li>
                            <li><strong>Despre Noi:</strong> Prezentare companie, statistici, integrare <em>element video</em> demonstrativ.</li>
                            <li><strong>Meniu Produse:</strong> Catalog cu filtrare dinamică pe categorii și coș de cumpărături live.</li>
                            <li><strong>Campanie & Social Media:</strong> Obiective, spot <em>audio</em>, simulări vizuale <em>Facebook & Instagram</em>.</li>
                            <li><strong>Blog asociat:</strong> Articole optimizate pentru atragerea de trafic organic.</li>
                            <li><strong>Chestionar & Feedback:</strong> Colectare opinii cu generare de statistici în timp real.</li>
                        </ol>
                    </div>
                </div>

                <div class="panel-card full-width-panel">
                    <div class="panel-title">4. Concluziile Studiului de Caz</div>
                    <div class="panel-body">
                        <p>Implementarea unei prezențe unificate pe cel puțin două rețele sociale de top (Facebook și Instagram) interconectate cu o aplicație web complet dinamică în React, adaptată pe mobil și echipată cu elemente interactive (video, spot audio, coș live, chestionare cu update instantaneu), reprezintă o soluție modernă și performantă pentru inițierea și dezvoltarea afacerii în mediul online.</p>
                        <p>Rețelele de socializare aduc trafic vizual direct, în timp ce aplicația web convertește vizitatorii în clienți și consolidează loialitatea prin colectarea și afișarea transparentă a recenziilor.</p>
                        
                        <div class="success-banner">
                            <i class="fa-solid fa-circle-check"></i> <strong>Sfat pentru student:</strong> Pentru referatul final în MS Word, realizați capturi de ecran (screenshots) din fiecare secțiune a acestui site web folosind tastele <code>Windows + Shift + S</code> și atașați-le la capitolele corespunzătoare!
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
