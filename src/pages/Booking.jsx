import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Booking = () => {
    const navigate = useNavigate();
    const s = {
        container: { maxWidth: '1200px', margin: '0 auto', padding: '0 20px' },
        sub: { display: 'block', textTransform: 'uppercase', fontSize: '11px', fontWeight: '900', letterSpacing: '8px', color: '#e1a91e', marginBottom: '25px', textAlign: 'center' },
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerText = 'Sending...';
        }

        try {
            const formData = new FormData(form);
            const response = await fetch('/sendmail.php', {
                method: 'POST',
                body: formData,
            });
            if (response.ok) {
                form.reset();
                navigate('/thank-you');
            } else {
                alert("Failed to send booking request. Please try again later.");
            }
        } catch (error) {
            console.error(error);
            alert("An error occurred while sending the message. Please try again.");
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerText = 'Submit Brief';
            }
        }
    };

    return (
        <main style={{ backgroundColor: '#fff', color: '#111', fontFamily: '"DM Sans", sans-serif' }}>
            {/* 1. HERO BANNER — Cinematic Sync */}
            <section style={{ 
                height: '450px', 
                backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("/img/page-header-img/bg.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                paddingTop: '60px',
                position: 'relative'
            }}>
                <style>
                    {`@import url('https://fonts.googleapis.com/css2?family=Lobster&family=DM+Sans:wght@400;500;700;900&display=swap');`}
                </style>
                <div style={s.container}>
                    <h1 style={{ 
                        fontFamily: '"Lobster", cursive', 
                        fontSize: 'clamp(40px, 8vw, 84px)', 
                        color: '#e1a91e', 
                        textTransform: 'none',
                        marginBottom: '15px',
                        textShadow: '2px 2px 10px rgba(0,0,0,0.4)'
                    }}>Book A Session</h1>
                    
                    <div style={{ 
                        display: 'flex', 
                        justifyContent: 'center', 
                        alignItems: 'center', 
                        gap: '10px',
                        fontSize: '13px',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: '2px'
                    }}>
                        <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>Home</Link>
                        <span style={{ color: '#fff' }}>/</span>
                        <span style={{ color: '#e1a91e' }}>Booking</span>
                    </div>
                </div>
            </section>

            {/* 2. FORM SECTION — Minimal Luxury */}
            <section style={{ padding: '120px 0', backgroundColor: '#f9f9f9' }}>
                <div style={s.container}>
                    <div style={{ 
                        backgroundColor: '#fff', 
                        maxWidth: '900px', 
                        margin: '0 auto', 
                        padding: '10% 5%', 
                        boxShadow: '0 60px 120px rgba(0,0,0,0.05)',
                        border: '1px solid #f0f0f0'
                    }}>
                        <div style={{ textAlign: 'center', marginBottom: '70px' }}>
                            <span style={s.sub}>Production Request</span>
                            <h2 style={{ fontSize: '42px', fontWeight: '950', letterSpacing: '-2px', color: '#111', marginBottom: '20px' }}>Initiate Your <span style={{ color: '#e1a91e' }}>Legacy.</span></h2>
                            <p style={{ maxWidth: '500px', margin: '0 auto', color: '#888', fontSize: '15px', lineHeight: '1.8' }}>Provide your production details below and our executive team will review your brief within 24 hours.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="row" style={{ display: 'flex', flexWrap: 'wrap', rowGap: '40px' }}>
                            <input type="hidden" name="_subject" value="New Booking Request from Kavya Productions" />

                            <div className="col-md-6 col-sm-12">
                                <label style={{ fontSize: '10px', fontWeight: '900', letterSpacing: '4px', textTransform: 'uppercase', color: '#111', display: 'block', marginBottom: '15px' }}>Your Name</label>
                                <input type="text" name="name" placeholder="Full Name" style={{ width: '100%', padding: '20px 0', border: 'none', borderBottom: '1px solid #ddd', fontSize: '15px', outline: 'none', color: '#333' }} required />
                            </div>
                            <div className="col-md-6 col-sm-12">
                                <label style={{ fontSize: '10px', fontWeight: '900', letterSpacing: '4px', textTransform: 'uppercase', color: '#111', display: 'block', marginBottom: '15px' }}>Business Email</label>
                                <input type="email" name="email" placeholder="Email Address" style={{ width: '100%', padding: '20px 0', border: 'none', borderBottom: '1px solid #ddd', fontSize: '15px', outline: 'none', color: '#333' }} required />
                            </div>
                            <div className="col-md-6 col-sm-12">
                                <label style={{ fontSize: '10px', fontWeight: '900', letterSpacing: '4px', textTransform: 'uppercase', color: '#111', display: 'block', marginBottom: '15px' }}>Phone Number</label>
                                <input type="tel" name="phone" placeholder="+123 456 7890" style={{ width: '100%', padding: '20px 0', border: 'none', borderBottom: '1px solid #ddd', fontSize: '15px', outline: 'none', color: '#333' }} required />
                            </div>
                            <div className="col-md-6 col-sm-12">
                                <label style={{ fontSize: '10px', fontWeight: '900', letterSpacing: '4px', textTransform: 'uppercase', color: '#111', display: 'block', marginBottom: '15px' }}>Service Portfolio</label>
                                <select name="service" style={{ width: '100%', padding: '20px 0', border: 'none', borderBottom: '1px solid #ddd', fontSize: '15px', outline: 'none', color: '#333', cursor: 'pointer', appearance: 'none', background: 'transparent' }} required>
                                    <option value="">Select Category</option>
                                    <option value="podcast">Podcast Shoot</option>
                                    <option value="resort">Hotel / Resort Cinematography</option>
                                    <option value="corporate">Corporate Identity</option>
                                    <option value="ads">Social Media Ads & UGC</option>
                                </select>
                            </div>
                            <div className="col-md-12">
                                <label style={{ fontSize: '10px', fontWeight: '900', letterSpacing: '4px', textTransform: 'uppercase', color: '#111', display: 'block', marginBottom: '15px' }}>Production Concept</label>
                                <textarea name="concept" rows="4" placeholder="Briefly describe your vision or requirements..." style={{ width: '100%', padding: '20px 0', border: 'none', borderBottom: '1px solid #ddd', fontSize: '15px', outline: 'none', color: '#333', resize: 'none' }} required></textarea>
                            </div>
                            <div className="col-md-12" style={{ textAlign: 'center', marginTop: '40px' }}>
                                <button type="submit" style={{ 
                                    backgroundColor: '#e1a91e', 
                                    color: '#000', 
                                    padding: '22px 90px', 
                                    fontSize: '13px', 
                                    fontWeight: '950', 
                                    letterSpacing: '6px', 
                                    textTransform: 'uppercase', 
                                    border: 'none', 
                                    cursor: 'pointer',
                                    boxShadow: '0 20px 40px rgba(225, 169, 30, 0.2)'
                                }}>Submit Brief</button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* 3. WORKFLOW — Professional Strip */}
            <section style={{ padding: '120px 0', backgroundColor: '#fff', borderTop: '1px solid #f0f0f0' }}>
                <div style={s.container}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '60px', flexWrap: 'wrap' }}>
                        {[
                            { step: "01", title: "Submit Brief", desc: "Share your vision through our secure production portal." },
                            { step: "02", title: "Creative Audit", desc: "Our specialists review and align with your brand standards." },
                            { step: "03", title: "Production Day", desc: "Execution of the cinematic strategy in high fidelity." }
                        ].map((item, i) => (
                            <div key={i} style={{ flex: '1 1 300px' }}>
                                <span style={{ fontSize: '42px', fontWeight: '950', color: '#e1a91e', opacity: 0.15, display: 'block', marginBottom: '-20px' }}>{item.step}</span>
                                <h4 style={{ fontSize: '18px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '2px', color: '#000', marginBottom: '20px', position: 'relative' }}>{item.title}</h4>
                                <p style={{ fontSize: '14px', color: '#888', lineHeight: '1.8' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Booking;
