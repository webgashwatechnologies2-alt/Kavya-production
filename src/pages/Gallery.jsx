import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Gallery = () => {
    const [activeFilter, setActiveFilter] = useState('all');

    const galleryItems = [
        { src: '/img/portfolio-img/01.jpg', category: 'corporate', title: 'Corporate Vision' },
        { src: '/img/portfolio-img/podcastshhot.jpg', category: 'podcast', title: 'Studio Session' },
        { src: '/img/portfolio-img/hotelshoot.jpeg', category: 'resort', title: 'Luxury Escape' },
        { src: '/img/portfolio-img/02.jpg', category: 'ads', title: 'Digital Campaign' },
        { src: '/img/portfolio-img/brandshoot.jpg', category: 'corporate', title: 'Brand Identity' },
        { src: '/img/portfolio-img/03.jpg', category: 'resort', title: 'Resort Showcase' },
        { src: '/img/portfolio-img/ugcshoot.jpg', category: 'ads', title: 'UGC Creation' },
        { src: '/img/portfolio-img/04.jpg', category: 'podcast', title: 'The Conversation' },
        { src: '/img/portfolio-img/productshoot.jpg', category: 'corporate', title: 'Product Spotlight' },
        { src: '/img/portfolio-img/05.jpg', category: 'resort', title: 'Scenic Frames' },
        { src: '/img/portfolio-img/officeshoot.jpg', category: 'corporate', title: 'Office Culture' },
        { src: '/img/portfolio-img/06.jpg', category: 'ads', title: 'Ad Campaign' },
    ];

    const filters = [
        { key: 'all', label: 'All Works' },
        { key: 'podcast', label: 'Podcasts' },
        { key: 'resort', label: 'Resorts' },
        { key: 'corporate', label: 'Corporate' },
        { key: 'ads', label: 'Ads & UGC' }
    ];

    const filteredItems = activeFilter === 'all'
        ? galleryItems
        : galleryItems.filter(item => item.category === activeFilter);

    const s = {
        container: { maxWidth: '1200px', margin: '0 auto', padding: '0 20px' },
        sub: { display: 'block', textTransform: 'uppercase', fontSize: '11px', fontWeight: '900', letterSpacing: '8px', color: '#e1a91e', marginBottom: '25px', textAlign: 'center' },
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
                        marginBottom: '50px',
                        textShadow: '2px 2px 10px rgba(0,0,0,0.4)'
                    }}>Our Gallery</h1>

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
                        <span style={{ color: '#e1a91e' }}>Gallery</span>
                    </div>
                </div>
            </section>

            {/* 2. GALLERY — Modern Editorial Grid */}
            <section style={{ padding: '120px 0', backgroundColor: '#fff' }}>
                <div style={s.container}>
                    <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                        <span style={s.sub}>Visual Legacy</span>
                        <h2 style={{ fontSize: '42px', fontWeight: '950', letterSpacing: '-2px', color: '#111', marginBottom: '40px' }}>Excellence In <span style={{ color: '#e1a91e' }}>Every Frame.</span></h2>

                        {/* Minimal Filter Bar */}
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
                            {filters.map((f) => (
                                <button
                                    key={f.key}
                                    onClick={() => setActiveFilter(f.key)}
                                    style={{
                                        background: 'none',
                                        border: 'none',
                                        fontSize: '11px',
                                        fontWeight: '900',
                                        textTransform: 'uppercase',
                                        letterSpacing: '3px',
                                        color: activeFilter === f.key ? '#e1a91e' : '#aaa',
                                        cursor: 'pointer',
                                        position: 'relative',
                                        padding: '10px 0',
                                        transition: 'all 0.3s ease'
                                    }}
                                >
                                    {f.label}
                                    {activeFilter === f.key && (
                                        <div style={{ position: 'absolute', bottom: '-21px', left: 0, width: '100%', height: '2px', backgroundColor: '#e1a91e' }}></div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Staggered Grid */}
                    <div className="row" style={{ display: 'flex', flexWrap: 'wrap', margin: '0 -15px' }}>
                        {filteredItems.map((item, index) => (
                            <div key={index} className="col-md-4 col-sm-6" style={{ padding: '15px', marginBottom: '10px' }}>
                                <div style={{
                                    position: 'relative',
                                    overflow: 'hidden',
                                    backgroundColor: '#000',
                                    height: '500px',
                                    cursor: 'pointer',
                                    transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
                                }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.querySelector('img').style.transform = 'scale(1.1)';
                                        e.currentTarget.querySelector('.overlay').style.opacity = '1';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.querySelector('img').style.transform = 'scale(1)';
                                        e.currentTarget.querySelector('.overlay').style.opacity = '0';
                                    }}
                                >
                                    <img
                                        src={item.src}
                                        alt={item.title}
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'cover',
                                            transition: 'transform 0.8s ease',
                                            opacity: 0.9
                                        }}
                                    />

                                    {/* Elegant Overlay */}
                                    <div className="overlay" style={{
                                        position: 'absolute',
                                        top: 0, left: 0, right: 0, bottom: 0,
                                        background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'flex-end',
                                        padding: '40px',
                                        opacity: 0,
                                        transition: 'opacity 0.4s ease'
                                    }}>
                                        <span style={{ color: '#e1a91e', fontSize: '10px', fontWeight: '900', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '10px' }}>{item.category}</span>
                                        <h4 style={{ color: '#fff', fontSize: '20px', fontWeight: '800', margin: 0, letterSpacing: '-0.5px' }}>{item.title}</h4>
                                        <div style={{ width: '30px', height: '2px', backgroundColor: '#e1a91e', marginTop: '20px', transition: 'width 0.4s ease' }}></div>
                                    </div>

                                    {/* Perspective Glass Badge */}
                                    <div style={{
                                        position: 'absolute',
                                        top: '20px',
                                        right: '20px',
                                        padding: '10px 15px',
                                        backgroundColor: 'rgba(255,255,255,0.1)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        color: '#fff',
                                        fontSize: '9px',
                                        fontWeight: '900',
                                        letterSpacing: '2px'
                                    }}>
                                        FRAME — 0{index + 1}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. CINEMATIC STATS — Luxury Minimal */}
            <section style={{ padding: '80px 0', backgroundColor: '#000', color: '#fff' }}>
                <div style={s.container}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
                        {[
                            { num: '500+', label: 'Masterpieces' },
                            { num: '200+', label: 'Partners' },
                            { num: '10+', label: 'Citations' },
                            { num: '12yr', label: 'Legacy' }
                        ].map((stat, i) => (
                            <div key={i} style={{ flex: '1 1 200px', textAlign: 'center', padding: '20px', borderRight: i < 3 ? '1px solid #222' : 'none' }}>
                                <h3 style={{ fontSize: '38px', fontWeight: '950', color: '#e1a91e', marginBottom: '5px' }}>{stat.num}</h3>
                                <p style={{ fontSize: '10px', fontWeight: '900', letterSpacing: '4px', textTransform: 'uppercase', color: '#555', margin: 0 }}>{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. CLOSING — Minimal CTA */}
            <section style={{ padding: '160px 0', backgroundColor: '#fff', textAlign: 'center' }}>
                <div style={s.container}>
                    <span style={s.sub}>Bespoke Production</span>
                    <h2 style={{ fontSize: '42px', fontWeight: '950', letterSpacing: '-2px', color: '#111', marginBottom: '50px' }}>Ready to Create <span style={{ color: '#e1a91e' }}>Together?</span></h2>

                    <Link to="/booking" style={{
                        border: '2px solid #111',
                        color: '#111',
                        padding: '20px 70px',
                        fontSize: '13px',
                        fontWeight: '900',
                        textTransform: 'uppercase',
                        letterSpacing: '5px',
                        textDecoration: 'none',
                        transition: 'all 0.4s ease',
                        display: 'inline-block'
                    }}
                        onMouseOver={(e) => { e.target.style.backgroundColor = '#e1a91e'; e.target.style.borderColor = '#e1a91e'; e.target.style.color = '#000'; }}
                        onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.borderColor = '#111'; e.target.style.color = '#111'; }}
                    >Initiate Session</Link>

                    <p style={{ marginTop: '50px', fontSize: '12px', color: '#999', letterSpacing: '1px' }}>Limited availability for 2026 production cycles.</p>
                </div>
            </section>
        </main>
    );
};

export default Gallery;
