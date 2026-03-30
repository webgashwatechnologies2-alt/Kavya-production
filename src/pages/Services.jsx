import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
    const serviceList = [
        {
            title: "Podcast Shoot",
            icon: "fa-microphone",
            slug: "podcast-shoot",
            desc: "Professional multi-cam podcast setup with studio-grade audio, clear visuals, and a comfortable atmosphere for deep conversations.",
            img: "/img/portfolio-img/podcastshhot.jpg"
        },
        {
            title: "UGC Video Shoot",
            icon: "fa-video-camera",
            slug: "ugc-video-shoot",
            desc: "Authentic, high-energy user-generated content for brands that want to connect with their audience naturally on platforms like TikTok and Reels.",
            img: "/img/portfolio-img/ugcshoot.jpg"
        },
        {
            title: "Hotel/Resort Shoot",
            icon: "fa-building",
            slug: "hotel-resort-shoot",
            desc: "Breathtaking premium cinematography that highlights the luxury, architecture, and experience of stays, resorts, and properties.",
            img: "/img/portfolio-img/hotelshoot.jpeg"
        },
        {
            title: "Corporate/Office Shoot",
            icon: "fa-briefcase",
            slug: "corporate-office-shoot",
            desc: "Showcase your work culture, office premises, and professional ethics through high-quality corporate videos and employee stories.",
            img: "/img/portfolio-img/officeshoot.jpg"
        },
        {
            title: "Social Media Ads Shoot",
            icon: "fa-bullhorn",
            slug: "social-media-ads-shoot",
            desc: "Short, punchy, and result-driven video advertisements designed to stop the scroll and convert viewers into loyal customers.",
            img: "/img/portfolio-img/brandshoot.jpg"
        },
        {
            title: "Product Shoot",
            icon: "fa-shopping-bag",
            slug: "product-shoot",
            desc: "Sleek, high-detail product videography and photography that highlights every feature and detail for e-commerce and marketing.",
            img: "/img/portfolio-img/productshoot.jpg"
        }
    ];

    const s = {
        container: { maxWidth: '1200px', margin: '0 auto', padding: '0 20px' },
    };

    return (
        <main style={{ fontFamily: '"DM Sans", sans-serif' }}>
            {/* 1. HERO BANNER */}
            <section style={{
                height: '450px',
                backgroundImage: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("/img/page-header-img/bg.jpg")',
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
                        marginBottom: '35px',
                        textShadow: '2px 2px 10px rgba(0,0,0,0.4)'
                    }}>Our Services</h1>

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
                        <span style={{ color: '#e1a91e' }}>Services</span>
                    </div>
                </div>
            </section>

            {/* Premium Service Cards */}
            <section style={{ padding: '120px 0 100px', backgroundColor: '#fff' }}>
                <div className="container">
                    <div className="text-center" style={{ marginBottom: '80px' }}>
                        <span style={{ display: 'block', textTransform: 'uppercase', fontWeight: '900', marginBottom: '20px', color: '#e1a91e', fontSize: '11px', letterSpacing: '8px' }}>What We Offer</span>
                        <h2 style={{ fontSize: '42px', fontWeight: '950', letterSpacing: '-2px', color: '#111', marginBottom: '20px' }}>Cinematic Services, <span style={{ color: '#e1a91e' }}>Tailored</span> For You</h2>
                        <div style={{ width: '60px', height: '2px', backgroundColor: '#e1a91e', margin: '0 auto 30px' }}></div>
                        <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '16px', color: '#777', lineHeight: '1.8' }}>From concept to final cut, we deliver world-class production services designed to elevate your brand and captivate your audience.</p>
                    </div>

                    <div className="row">
                        {serviceList.map((service, index) => (
                            <React.Fragment key={index}>
                                <div className="col-md-4 col-sm-6" style={{ marginBottom: '30px' }}>
                                    <div style={{
                                        padding: '50px 35px',
                                        border: '1px solid #f0f0f0',
                                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        backgroundColor: '#fff',
                                        height: '100%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: 'center',
                                        textAlign: 'center'
                                    }}
                                        onMouseOver={(e) => {
                                            e.currentTarget.style.borderColor = '#e1a91e';
                                            e.currentTarget.style.transform = 'translateY(-10px)';
                                            e.currentTarget.style.boxShadow = '0 30px 60px rgba(0,0,0,0.08)';
                                            e.currentTarget.querySelector('.service-accent').style.width = '100%';
                                        }}
                                        onMouseOut={(e) => {
                                            e.currentTarget.style.borderColor = '#f0f0f0';
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = 'none';
                                            e.currentTarget.querySelector('.service-accent').style.width = '0%';
                                        }}
                                    >
                                        <div style={{ position: 'absolute', top: '15px', right: '20px', fontSize: '60px', fontWeight: '950', color: '#fafafa', lineHeight: 1 }}>
                                            {String(index + 1).padStart(2, '0')}
                                        </div>

                                        <div style={{
                                            width: '80px', height: '80px',
                                            border: '1px solid rgba(225,169,30,0.3)',
                                            borderRadius: '50%',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            marginBottom: '30px',
                                            position: 'relative',
                                            zIndex: 1
                                        }}>
                                            <i className={`fa ${service.icon}`} style={{ fontSize: '28px', color: '#e1a91e' }}></i>
                                        </div>

                                        <h3 style={{
                                            fontSize: '15px', fontWeight: '800',
                                            textTransform: 'uppercase', letterSpacing: '3px',
                                            color: '#111', marginBottom: '20px',
                                            position: 'relative', zIndex: 1
                                        }}>{service.title}</h3>

                                        <p style={{
                                            fontSize: '14px', color: '#888',
                                            lineHeight: '1.8', marginBottom: '30px',
                                            position: 'relative', zIndex: 1,
                                            flex: 1
                                        }}>{service.desc}</p>

                                        <Link to={`/services/${service.slug}`} style={{
                                            border: '1px solid #e1a91e',
                                            color: '#e1a91e',
                                            padding: '10px 30px',
                                            fontSize: '11px',
                                            fontWeight: '800',
                                            textTransform: 'uppercase',
                                            letterSpacing: '3px',
                                            textDecoration: 'none',
                                            transition: 'all 0.3s ease',
                                            position: 'relative', zIndex: 1
                                        }}
                                            onMouseOver={(e) => { e.target.style.backgroundColor = '#e1a91e'; e.target.style.color = '#000'; }}
                                            onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#e1a91e'; }}
                                        >View Details</Link>

                                        <div className="service-accent" style={{
                                            position: 'absolute', bottom: '0', left: '0',
                                            width: '0%', height: '3px',
                                            backgroundColor: '#e1a91e',
                                            transition: 'width 0.4s ease'
                                        }}></div>
                                    </div>
                                </div>
                                {(index + 1) % 3 === 0 && (
                                    <div className="clearfix visible-md visible-lg"></div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Workflow Strip */}
            <section style={{ padding: '80px 0', backgroundColor: '#111' }}>
                <div className="container">
                    <div className="row text-center">
                        {[
                            { step: '01', label: 'Discovery Call' },
                            { step: '02', label: 'Creative Brief' },
                            { step: '03', label: 'Production Day' },
                            { step: '04', label: 'Post-Production' },
                            { step: '05', label: 'Final Delivery' }
                        ].map((item, i) => (
                            <div key={i} className="col-md-2 col-sm-4 col-xs-6" style={{ position: 'relative', marginBottom: '20px' }}>
                                <div style={{ padding: '20px 10px' }}>
                                    <span style={{ color: '#e1a91e', fontSize: '28px', fontWeight: '950', display: 'block', marginBottom: '10px' }}>{item.step}</span>
                                    <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px' }}>{item.label}</span>
                                </div>
                                {i < 4 && (
                                    <div className="hidden-xs hidden-sm" style={{ position: 'absolute', right: '0', top: '25%', height: '50%', width: '1px', backgroundColor: 'rgba(255,255,255,0.1)' }}></div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section style={{ padding: '120px 0', backgroundColor: '#000', position: 'relative', overflow: 'hidden' }}>
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundImage: 'url("/img/portfolio-img/03.jpg")',
                    backgroundSize: 'cover', backgroundPosition: 'center',
                    filter: 'brightness(0.12) grayscale(1)',
                    zIndex: 0
                }}></div>

                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="row">
                        <div className="col-md-7">
                            <span style={{ display: 'block', textTransform: 'uppercase', fontWeight: '900', marginBottom: '20px', color: '#e1a91e', fontSize: '11px', letterSpacing: '8px' }}>The Kavya Difference</span>
                            <h2 style={{ color: '#fff', marginBottom: '40px', fontSize: '42px', fontWeight: '950', letterSpacing: '-2px', lineHeight: '1.1' }}>Why Leading Brands <br />Choose <span style={{ color: '#e1a91e' }}>Kavya Production</span></h2>
                            <p style={{ color: '#fff', opacity: 0.5, fontSize: '16px', lineHeight: '1.8', maxWidth: '550px', marginBottom: '40px' }}>
                                We aren't just a production house; we are your creative partners. We focus on delivering visual excellence that matches the premium quality of your brand.
                            </p>
                            <div className="row">
                                {[
                                    'High-End Equipment (4K/6K Support)',
                                    'Expert Creative Direction',
                                    'Rapid Turnaround Times',
                                    'Result-Driven Content Strategies',
                                    'Dedicated Project Manager',
                                    'Unlimited Revision Support'
                                ].map((item, i) => (
                                    <div key={i} className="col-sm-6">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
                                            <div style={{ width: '28px', height: '28px', minWidth: '28px', border: '1px solid rgba(225,169,30,0.4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                <i className="fa fa-check" style={{ fontSize: '10px', color: '#e1a91e' }}></i>
                                            </div>
                                            <span style={{ color: '#fff', fontSize: '14px', fontWeight: '600', opacity: 0.75 }}>{item}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="col-md-5 hidden-xs hidden-sm">
                            <div style={{ position: 'relative' }}>
                                <div style={{
                                    width: '100%', height: '500px',
                                    backgroundImage: 'url("/img/portfolio-img/01.jpg")',
                                    backgroundSize: 'cover', backgroundPosition: 'center',
                                    boxShadow: '0 40px 80px rgba(0,0,0,0.4)'
                                }}></div>
                                <div style={{ position: 'absolute', top: '-15px', right: '-15px', width: '60px', height: '60px', border: '3px solid #e1a91e', borderLeft: 'none', borderBottom: 'none' }}></div>
                                <div style={{ position: 'absolute', bottom: '-15px', left: '-15px', width: '60px', height: '60px', border: '3px solid #e1a91e', borderRight: 'none', borderTop: 'none' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section style={{ padding: '120px 0', backgroundColor: '#fff' }}>
                <div className="container text-center">
                    <span style={{ display: 'block', textTransform: 'uppercase', fontWeight: '900', marginBottom: '20px', color: '#e1a91e', fontSize: '11px', letterSpacing: '8px' }}>Let's Create Together</span>
                    <h2 style={{ fontSize: '42px', fontWeight: '950', letterSpacing: '-2px', color: '#111', marginBottom: '25px' }}>Ready to Bring Your <span style={{ color: '#e1a91e' }}>Vision</span> to Life?</h2>
                    <p style={{ maxWidth: '500px', margin: '0 auto 50px', color: '#888', fontSize: '15px', lineHeight: '1.8' }}>Tell us about your project and let our team craft a custom production plan tailored to your goals.</p>
                    <Link to="/booking" style={{
                        border: '2px solid #111',
                        color: '#111',
                        padding: '18px 60px',
                        fontSize: '13px',
                        fontWeight: '900',
                        textTransform: 'uppercase',
                        letterSpacing: '4px',
                        textDecoration: 'none',
                        transition: 'all 0.4s ease',
                        display: 'inline-block'
                    }}
                        onMouseOver={(e) => { e.target.style.backgroundColor = '#e1a91e'; e.target.style.borderColor = '#e1a91e'; e.target.style.color = '#000'; }}
                        onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.borderColor = '#111'; e.target.style.color = '#111'; }}
                    >BOOK A SESSION</Link>
                </div>
            </section>
        </main>
    );
};

export default Services;
