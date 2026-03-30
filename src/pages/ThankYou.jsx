import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const ThankYou = () => {
    // Scroll to top when loaded
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const s = {
        container: { maxWidth: '1200px', margin: '0 auto', padding: '0 20px' },
        sub: { display: 'block', textTransform: 'uppercase', fontSize: '11px', fontWeight: '900', letterSpacing: '8px', color: '#e1a91e', marginBottom: '25px', textAlign: 'center' },
    };

    return (
        <main style={{ backgroundColor: '#fff', color: '#111', fontFamily: '"DM Sans", sans-serif' }}>
            {/* HERO BANNER */}
            <section style={{ 
                height: '70vh', 
                minHeight: '500px',
                backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url("/img/page-header-img/bg.jpg")',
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
                    <div style={{ marginBottom: '30px' }}>
                        <i className="fa fa-envelope-o" style={{ fontSize: '80px', color: '#e1a91e' }}></i>
                    </div>
                    <span style={s.sub}>Submission Successful</span>
                    <h1 style={{ 
                        fontFamily: '"Lobster", cursive', 
                        fontSize: 'clamp(40px, 8vw, 84px)', 
                        color: '#fff', 
                        textTransform: 'none',
                        marginBottom: '20px',
                        textShadow: '2px 2px 10px rgba(0,0,0,0.4)',
                        lineHeight: '1.2'
                    }}>Thank You</h1>
                    
                    <p style={{ 
                        color: '#ddd', 
                        fontSize: '16px', 
                        maxWidth: '600px', 
                        margin: '0 auto 40px',
                        lineHeight: '1.8'
                    }}>
                        Your message has been received by our executive team. We appreciate you reaching out and will be in touch with you shortly to discuss your vision.
                    </p>

                    <Link to="/" style={{ 
                        display: 'inline-block',
                        backgroundColor: '#e1a91e', 
                        color: '#000', 
                        padding: '18px 50px', 
                        fontSize: '13px', 
                        fontWeight: '950', 
                        letterSpacing: '4px', 
                        textTransform: 'uppercase', 
                        textDecoration: 'none',
                        border: 'none', 
                        cursor: 'pointer',
                        boxShadow: '0 20px 40px rgba(225, 169, 30, 0.2)'
                    }}>Back to Home</Link>
                </div>
            </section>
        </main>
    );
};

export default ThankYou;
