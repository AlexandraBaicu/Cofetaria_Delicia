import React, { useState } from 'react';
import './SurveyFeedback.css';

export default function SurveyFeedback({ onShowToast }) {
    // Dynamic Stats State
    const [surveySubmissions, setSurveySubmissions] = useState({
        total: 124,
        avgRating: 4.8,
        positiveAspect: 96
    });

    const [surveyForm, setSurveyForm] = useState({ rating: '5', aspect: 'foarte_multumit', channel: '' });

    // Dynamic Feedback Reviews State
    const [reviews, setReviews] = useState([
        { id: 'r1', name: 'Maria Ionescu', text: 'Cele mai bune ecleruri din oraș! Livrarea impecabilă la botezul fetiței mele.', date: 'Acum o zi' },
        { id: 'r2', name: 'Andrei Vasilescu', text: 'Recomand cu căldură tortul cu mousse de ciocolată. Oaspeții noștri au fost încântați!', date: 'Acum 3 zile' }
    ]);

    const [feedbackForm, setFeedbackForm] = useState({ name: '', email: '', subject: '', message: '' });

    const handleSurveySubmit = (e) => {
        e.preventDefault();
        
        // Dynamically update statistics
        const newTotal = surveySubmissions.total + 1;
        const currentRatingSum = surveySubmissions.avgRating * surveySubmissions.total;
        const newAvgRating = parseFloat(((currentRatingSum + parseInt(surveyForm.rating)) / newTotal).toFixed(1));
        
        setSurveySubmissions({
            total: newTotal,
            avgRating: newAvgRating,
            positiveAspect: surveyForm.aspect.includes('multumit') ? Math.min(100, surveySubmissions.positiveAspect + 1) : surveySubmissions.positiveAspect
        });

        onShowToast('Chestionarul a fost trimis! Rezultatele statistice au fost actualizate live.');
        setSurveyForm({ rating: '5', aspect: 'foarte_multumit', channel: '' });
    };

    const handleFeedbackSubmit = (e) => {
        e.preventDefault();
        if (!feedbackForm.name || !feedbackForm.message) return;

        // Dynamically prepend new feedback to reviews list
        const newReview = {
            id: Date.now().toString(),
            name: feedbackForm.name,
            text: feedbackForm.message,
            date: 'Chiar acum'
        };

        setReviews([newReview, ...reviews]);
        onShowToast('Feedback-ul a fost adăugat live în lista recenziilor recente!');
        setFeedbackForm({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <section class="survey-section">
            <div class="section-header">
                <h2>Satisfacție și Opinii Clienți</h2>
                <p>Măsurarea transparentă a performanței și recepția deschisă a părerilor din partea cumpărătorilor</p>
            </div>

            {/* Dynamic Statistics Bar Panel */}
            <div class="live-stats-panel">
                <div class="stat-header">
                    <h3>
                        <i class="fa-solid fa-chart-line"></i> Indicatori de Satisfacție (Timp Real)
                    </h3>
                    <span class="submissions-count">{surveySubmissions.total} chestionare completate</span>
                </div>

                <div class="stats-bars">
                    <div class="stat-bar-group">
                        <div class="bar-labels">
                            <span>Calitatea și Gustul (Rating mediu)</span>
                            <strong>{surveySubmissions.avgRating} / 5.0 ★</strong>
                        </div>
                        <div class="progress-track">
                            <div 
                                class="progress-fill gold-fill" 
                                style={{ width: `${(surveySubmissions.avgRating / 5) * 100}%` }}
                            ></div>
                        </div>
                    </div>

                    <div class="stat-bar-group">
                        <div class="bar-labels">
                            <span>Prezentare & Aspect (Opinii pozitive)</span>
                            <strong>{surveySubmissions.positiveAspect}%</strong>
                        </div>
                        <div class="progress-track">
                            <div 
                                class="progress-fill raspberry-fill" 
                                style={{ width: `${surveySubmissions.positiveAspect}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="forms-container">
                {/* Academic Requirement: Chestionare de măsurare a satisfacției clienților */}
                <div class="form-box survey-box">
                    <h3><i class="fa-solid fa-square-poll-vertical"></i> Chestionare de Măsurare a Satisfacției Clienților</h3>
                    <p class="form-subtitle">Completați pentru a ajusta imediat procentajele globale de mai sus</p>
                    
                    <form onSubmit={handleSurveySubmit}>
                        {/* Question 1 */}
                        <div class="form-group">
                            <label class="question-label">1. Cum apreciați calitatea și gustul produselor noastre?</label>
                            <select 
                                class="form-control" 
                                value={surveyForm.rating} 
                                onChange={(e) => setSurveyForm({...surveyForm, rating: e.target.value})}
                                required
                            >
                                <option value="5">★★★★★ - Excelent</option>
                                <option value="4">★★★★☆ - Foarte bun</option>
                                <option value="3">★★★☆☆ - Bun</option>
                                <option value="2">★★☆☆☆ - Satisfăcător</option>
                                <option value="1">★☆☆☆☆ - Slab</option>
                            </select>
                        </div>

                        {/* Question 2 */}
                        <div class="form-group">
                            <label class="question-label">2. Cât de mulțumit sunteți de aspectul și prezentarea prăjiturilor?</label>
                            <div class="radio-options">
                                <label>
                                    <input 
                                        type="radio" 
                                        name="aspect" 
                                        value="foarte_multumit" 
                                        checked={surveyForm.aspect === 'foarte_multumit'}
                                        onChange={() => setSurveyForm({...surveyForm, aspect: 'foarte_multumit'})}
                                    /> Foarte mulțumit
                                </label>
                                <label>
                                    <input 
                                        type="radio" 
                                        name="aspect" 
                                        value="multumit" 
                                        checked={surveyForm.aspect === 'multumit'}
                                        onChange={() => setSurveyForm({...surveyForm, aspect: 'multumit'})}
                                    /> Mulțumit
                                </label>
                                <label>
                                    <input 
                                        type="radio" 
                                        name="aspect" 
                                        value="neutru" 
                                        checked={surveyForm.aspect === 'neutru'}
                                        onChange={() => setSurveyForm({...surveyForm, aspect: 'neutru'})}
                                    /> Neutru
                                </label>
                            </div>
                        </div>

                        {/* Question 3 */}
                        <div class="form-group">
                            <label class="question-label">3. Cum ați interacționat cu sistemul nostru de comenzi?</label>
                            <select 
                                class="form-control" 
                                value={surveyForm.channel}
                                onChange={(e) => setSurveyForm({...surveyForm, channel: e.target.value})}
                                required
                            >
                                <option value="">-- Alegeți o opțiune --</option>
                                <option value="online_site">Direct pe Site-ul Web</option>
                                <option value="social_media">Prin Facebook / Instagram</option>
                                <option value="telefon">Telefonic</option>
                            </select>
                        </div>

                        <button type="submit" class="btn btn-primary submit-btn">
                            Trimite Răspunsul (Update Live)
                        </button>
                    </form>
                </div>

                {/* Academic Requirement: Elemente pentru recepția de feedback de la clienți */}
                <div class="form-box contact-box">
                    <h3><i class="fa-solid fa-comments"></i> Elemente pentru Recepția de Feedback de la Clienți</h3>
                    <p class="form-subtitle">Scrie-ne o recenzie pentru a fi recepționată și randată instantaneu în lista de mai jos:</p>

                    <form onSubmit={handleFeedbackSubmit}>
                        <div class="form-group">
                            <label>Nume și Prenume</label>
                            <input 
                                type="text" 
                                class="form-control" 
                                placeholder="Ex: Ioana Popescu" 
                                value={feedbackForm.name}
                                onChange={(e) => setFeedbackForm({...feedbackForm, name: e.target.value})}
                                required 
                            />
                        </div>

                        <div class="form-group">
                            <label>Adresa de Email</label>
                            <input 
                                type="email" 
                                class="form-control" 
                                placeholder="Ex: ioana@email.com" 
                                value={feedbackForm.email}
                                onChange={(e) => setFeedbackForm({...feedbackForm, email: e.target.value})}
                                required 
                            />
                        </div>

                        <div class="form-group">
                            <label>Mesajul / Recenzia dumneavoastră</label>
                            <textarea 
                                class="form-control" 
                                rows="3" 
                                placeholder="Detaliază experiența ta aici..." 
                                value={feedbackForm.message}
                                onChange={(e) => setFeedbackForm({...feedbackForm, message: e.target.value})}
                                required
                            ></textarea>
                        </div>

                        <button type="submit" class="btn btn-secondary submit-btn">
                            Adaugă Recenzia Live
                        </button>
                    </form>
                </div>
            </div>

            {/* Dynamic Rendering of Reviews List */}
            <div class="live-reviews-list">
                <h3>Opinii și Recenzii Recepționate Recente</h3>
                <div class="reviews-grid">
                    {reviews.map(rev => (
                        <div class="review-card" key={rev.id}>
                            <div class="review-header">
                                <div class="review-author">
                                    <div class="author-avatar">{rev.name.charAt(0)}</div>
                                    <div>
                                        <strong>{rev.name}</strong>
                                        <span>Client Verificat</span>
                                    </div>
                                </div>
                                <span class="review-date">{rev.date}</span>
                            </div>
                            <p class="review-text">"{rev.text}"</p>
                            <div class="review-stars">★★★★★</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
