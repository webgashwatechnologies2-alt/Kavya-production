import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
    // Precise CSS Design System (Independent of Bootstrap)
    const s = {
        section: { padding: '160px 0', position: 'relative', overflow: 'hidden' },
        container: { maxWidth: '1200px', margin: '0 auto', padding: '0 20px' },
        flex: { display: 'flex', flexWrap: 'wrap', gap: '40px' },
        h1: { fontSize: 'clamp(50px, 8vw, 95px)', fontWeight: '950', letterSpacing: '-4px', color: '#fff', lineHeight: '1', margin: '0 0 40px' },
        h2: { fontSize: 'clamp(32px, 5vw, 60px)', fontWeight: '950', letterSpacing: '-2px', color: '#111', lineHeight: '1.1', marginBottom: '35px' },
        gold: { color: '#e1a91e' },
        sub: { display: 'block', textTransform: 'uppercase', fontSize: '11px', fontWeight: '900', letterSpacing: '8px', color: '#e1a91e', marginBottom: '25px', textAlign: 'center' },
        p: { fontSize: '17px', lineHeight: '1.9', color: '#555', margin: '0 0 35px' },
        card: { background: '#fff', padding: '40px', boxShadow: '0 30px 60px rgba(0,0,0,0.03)', borderRadius: '2px', border: '1px solid #f5f5f5', height: '100%', position: 'relative' }
    };

    return (
        <main style={{ backgroundColor: '#fff', color: '#111', fontFamily: '"DM Sans", sans-serif' }}>

            {/* 1. HERO BANNER — Screenshot Style */}
            <section style={{ 
                height: '450px', 
                backgroundImage: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("/img/page-header-img/bg.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                paddingTop: '60px'
            }}>
                {/* Importing Fonts locally for this page */}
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
                    }}>About Us</h1>
                    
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
                        <span style={{ color: '#e1a91e' }}>About</span>
                    </div>
                </div>
            </section>            {/* 1b. REFINED STATS STRIP — Ultra Minimal */}
            <div style={{ backgroundColor: '#000', padding: '40px 0', position: 'relative', zIndex: 10, borderBottom: '1px solid #1a1a1a' }}>
                <div style={s.container}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '30px', alignItems: 'center' }}>
                        {[
                            { n: "500+", t: "Masterpieces" },
                            { n: "200+", t: "Brand Partners" },
                            { n: "12yr", t: "Heritage" },
                            { n: "8k", t: "Resolution" }
                        ].map((st, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <div style={{ color: '#e1a91e', fontSize: '24px', fontWeight: '950', letterSpacing: '-1px' }}>{st.n}</div>
                                <div style={{ color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', fontSize: '10px', fontWeight: '900', letterSpacing: '4px' }}>{st.t}</div>
                                {i < 3 && <div style={{ width: '40px', height: '1px', backgroundColor: 'rgba(255,255,255,0.1)', marginLeft: '20px' }}></div>}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* 2. OUR STORY — Editorial Narrative Alignment ... (kept from previous step) */}
            <section style={{ ...s.section, background: '#fff' }}>
                <div style={s.container}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 450px), 1fr))', gap: '100px', alignItems: 'stretch' }}>
                        
                        {/* Image Composite with Floating Badge */}
                        <div style={{ position: 'relative', height: '100%' }}>
                            <div style={{ 
                                position: 'relative', 
                                zIndex: 2,
                                borderRadius: '4px',
                                overflow: 'hidden',
                                boxShadow: '0 50px 100px rgba(0,0,0,0.12)',
                                height: '100%'
                            }}>
                                <img src="/img/portfolio-img/02.jpg" alt="About" style={{ width: '100%', height: '100%', minHeight: '500px', objectFit: 'cover' }} />
                            </div>
                            
                            {/* Sophisticated Badge overlay */}
                            <div className="hidden-xs" style={{ 
                                position: 'absolute', 
                                bottom: '-30px', 
                                left: '-30px', 
                                backgroundColor: '#e1a91e', 
                                padding: '50px 40px', 
                                zIndex: 3,
                                boxShadow: '20px 20px 50px rgba(0,0,0,0.1)'
                            }}>
                                <div style={{ fontSize: '10px', fontWeight: '900', letterSpacing: '4px', color: '#000', marginBottom: '10px', opacity: 0.6 }}>LEGACY SINCE</div>
                                <div style={{ fontSize: '32px', fontWeight: '950', color: '#000', lineHeight: 1 }}>2012</div>
                                <div style={{ width: '30px', height: '2px', backgroundColor: '#000', marginTop: '20px' }}></div>
                            </div>

                            {/* Decorative Background Shape */}
                            <div className="hidden-xs" style={{ 
                                position: 'absolute', 
                                top: '-40px', 
                                right: '-40px', 
                                width: '100%', 
                                height: '100%', 
                                backgroundColor: '#fcfcfc', 
                                border: '1px solid #f0f0f0', 
                                zIndex: 1 
                            }}></div>
                        </div>

                        {/* Narrative Content */}
                        <div>
                            <span style={{ ...s.sub, textAlign: 'left', color: '#888', letterSpacing: '10px' }}>THE CREATIVE UNIT</span>
                            <h2 style={{ ...s.h2, textAlign: 'left', fontSize: 'clamp(32px, 5vw, 64px)', marginBottom: '40px' }}>
                                Where Artistry <br /> Meets <span style={{ ...s.gold, textDecoration: 'underline', textDecorationThickness: '2px', textUnderlineOffset: '10px' }}>Excellence.</span>
                            </h2>
                            <p style={{ ...s.p, fontSize: '18px', color: '#444', fontWeight: '400', marginBottom: '60px' }}>
                                Founded by PANKAJ SHARMA, Kavya Production is a boutique sanctuary for high-end visual storytelling. We curate a limited number of projects annually to ensure every frame meets our rigorous legacy standards.
                            </p>
                            
                            {/* Polished Feature Blocks */}
                            <div style={{ display: 'grid', gap: '15px' }}>
                                {[
                                    { t: "Technical Mastery", d: "Equipped with industry-leading 8K hardware and studio lighting rigs." },
                                    { t: "Bespoke Curation", d: "Custom aesthetic strategies tailored to every unique brand identity." },
                                    { t: "Global Post", d: "International color-grading standards for high-fidelity outputs." }
                                ].map((it, i) => (
                                    <div key={i} style={{ 
                                        display: 'flex', 
                                        gap: '30px', 
                                        padding: '35px', 
                                        backgroundColor: '#fff', 
                                        border: '1px solid #f2f2f2',
                                        transition: '0.3s'
                                    }}>
                                        <div style={{ 
                                            fontWeight: '950', 
                                            color: '#e1a91e', 
                                            fontSize: '14px',
                                            paddingTop: '3px'
                                        }}>0{i + 1}</div>
                                        <div>
                                            <h4 style={{ fontSize: '14px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '12px', color: '#111' }}>{it.t}</h4>
                                            <p style={{ margin: 0, fontSize: '14px', color: '#777', lineHeight: '1.7', fontWeight: '400' }}>{it.d}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. ATMOSPHERE — Broken Grid / Art Gallery Layout */}
            <section style={{ ...s.section, backgroundColor: '#000', color: '#fff' }}>
                <div style={s.container}>
                    <div style={{ marginBottom: '160px', position: 'relative' }}>
                         <span style={{ ...s.sub, textAlign: 'left', color: '#e1a91e' }}>PRODUCTION ENVIRONMENT</span>
                         <h2 style={{ ...s.h2, color: '#fff', textAlign: 'left', fontSize: 'clamp(40px, 7vw, 120px)', letterSpacing: '-6px', opacity: 0.8 }}>Studio Atmosphere.</h2>
                         <div className="hidden-xs" style={{ position: 'absolute', top: '10px', right: 0, width: '300px', fontSize: '12px', color: '#555', lineHeight: 2, letterSpacing: '2px', textAlign: 'right' }}>
                             A MONUMENTAL SPACE DESIGNED FOR HIGH-FIDELITY VISUAL CURATION AND ARTISTIC CLARITY.
                         </div>
                    </div>

                    <div className="row" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'stretch' }}>
                        {/* 01 Large Focal */}
                        <div className="col-md-7" style={{ position: 'relative', marginBottom: '50px', display: 'flex' }}>
                            <img src="/img/portfolio-img/hotelshoot.jpeg" alt="BTS" style={{ width: '100%', height: '100%', minHeight: '500px', objectFit: 'cover', filter: 'grayscale(0.2)' }} />
                            <div className="hidden-xs" style={{ position: 'absolute', top: '40px', left: '-40px', padding: '30px', backgroundColor: '#e1a91e', color: '#000', fontSize: '11px', fontWeight: '900', letterSpacing: '4px' }}>ARCHITECTURE & LIGHT</div>
                        </div>
                        
                        {/* 02 Founder Quote Wrap */}
                        <div className="col-md-4 col-md-offset-1" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                             <div style={{ borderLeft: '1px solid #333', paddingLeft: '40px', marginBottom: '80px', marginTop: '20px' }}>
                                 <h3 style={{ fontFamily: '"Lobster", cursive', fontSize: '42px', color: '#e1a91e', marginBottom: '30px' }}>Creative Vision</h3>
                                 <p style={{ fontSize: '18px', color: '#888', fontStyle: 'italic', lineHeight: 1.8 }}>"Every frame we capture is an architectural unit of brand legacy. We don't just take photos; we construct cinematic truths."</p>
                                 <div style={{ marginTop: '30px', fontWeight: '900', fontSize: '11px', letterSpacing: '6px', color: '#fff' }}>PANKAJ SHARMA <span style={{ color: '#e1a91e' }}>/</span> FOUNDER</div>
                             </div>
                             <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end' }}>
                                 <img src="/img/portfolio-img/podcastshhot.jpg" alt="BTS" style={{ width: '100%', height: 'auto', minHeight: '300px', maxHeight: '420px', objectFit: 'cover' }} />
                             </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. SIGNATURE UNITS — Minimalist Editorial Blocks */}
            <section style={{ ...s.section, backgroundColor: '#fff' }}>
                <div style={s.container}>
                    <div style={{ textAlign: 'center', marginBottom: '120px' }}>
                        <span style={s.sub}>Visual Specializations</span>
                        <h2 style={{ ...s.h2, textAlign: 'center', marginBottom: 0 }}>Our Signature <span style={s.gold}>Craft.</span></h2>
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))', borderTop: '1px solid #f0f0f0' }}>
                        {[
                            { t: "Commercial Brand", d: "Targeted visual stories for high-end brand positioning." },
                            { t: "Editorial Fashion", d: "Magazine-standard fashion and lifestyle aesthetics." },
                            { t: "Cinematic Event", d: "Grand celebrations captured with elite production fidelity." },
                            { t: "Architecture & Interior", d: "Strategic documentation of design, space, and light." },
                            { t: "Premium Podcast", d: "High-end visual/audio production with acoustic treatment." },
                            { t: "Corporate Profile", d: "Elite leadership portraits and professional brand headshots." }
                        ].map((srv, i) => (
                            <div key={i} style={{ 
                                padding: '60px', 
                                borderRight: i % 3 === 2 ? 'none' : '1px solid #f0f0f0',
                                borderBottom: '1px solid #f0f0f0',
                                transition: '0.5s background',
                                cursor: 'default'
                            }}>
                                <div style={{ fontSize: '11px', fontWeight: '900', color: '#e1a91e', marginBottom: '30px', letterSpacing: '3px' }}>EXP - 0{i + 1}</div>
                                <h4 style={{ fontWeight: '950', letterSpacing: '3px', textTransform: 'uppercase', fontSize: '20px', marginBottom: '20px', color: '#000' }}>{srv.t}</h4>
                                <p style={{ fontSize: '15px', color: '#777', lineHeight: '1.8', margin: 0, fontWeight: '400' }}>{srv.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default About;
