import React from 'react';
import { Link } from 'react-router-dom';

const services = [
    { title: "Podcast Shoot", icon: "fa-microphone", desc: "Professional multi-cam podcast studio setup with studio-grade audio and crisp visuals for lasting impressions.", slug: "podcast-shoot" },
    { title: "UGC Video Shoot", icon: "fa-video-camera", desc: "Raw, authentic user-generated content that converts viewers into loyal customers on Instagram & TikTok.", slug: "ugc-video-shoot" },
    { title: "Hotel / Resort Shoot", icon: "fa-building", desc: "Cinematic showcasing of luxury properties, interiors, amenities and experiences that attracts the right guests.", slug: "hotel-resort-shoot" },
    { title: "Corporate / Office Shoot", icon: "fa-briefcase", desc: "Professional corporate films that communicate your brand story, culture, and vision to the world.", slug: "corporate-office-shoot" },
    { title: "Social Media Ads Shoot", icon: "fa-bullhorn", desc: "Scroll-stopping, result-driven video ads specifically designed for Facebook, Instagram, and YouTube.", slug: "social-media-ads-shoot" },
    { title: "Product Shoot", icon: "fa-shopping-bag", desc: "High-detail product cinematography and photography that showcases every feature for e-commerce.", slug: "product-shoot" },
];

const portfolioItems = [
    { img: "/img/portfolio-img/productionshoot.jpg", title: "Podcast Production", cat: "Podcast" },
    { img: "/img/portfolio-img/hotelshoot.jpeg", title: "Resort Showcase", cat: "Hotel / Resort" },
    { img: "/img/portfolio-img/brandshoot.jpg", title: "Brand Campaign", cat: "Social Ads" },
    { img: "/img/portfolio-img/officeshoot.jpg", title: "Office Walkthrough", cat: "Corporate" },
    { img: "/img/portfolio-img/productshoot.jpg", title: "Product Launch", cat: "Product" },
    { img: "/img/portfolio-img/ugcshoot.jpg", title: "UGC Creation", cat: "UGC" },
];

const testimonials = [
    { name: "Aditya Sharma", role: "CEO – TechCraft India", review: "Kavya Production exceeded all expectations. The corporate film they made for us perfectly captured our brand ethos. Highly recommended!", avatar: "/img/testimonial-img/avatar-01.jpg" },
    { name: "Priya Mehta", role: "Marketing Head – Luxe Stays", review: "Our resort looks absolutely stunning on camera. Bookings increased significantly after we launched the video they produced!", avatar: "/img/testimonial-img/avatar-01.jpg" },
    { name: "Rohan Verma", role: "Founder – EcomBrand", review: "The product shoot they did for us is world-class. Clean, professional and delivered on time. Will definitely work again!", avatar: "/img/testimonial-img/avatar-01.jpg" },
];

const bannerSlides = [
    {
        bg: "/img/banner-img/slider-bg-02.jpg",
        caption: "Premium Video Production House",
        title: <>We Tell Your Brand <span className="text-primary">Story</span> Through Cinema</>,
        desc: "Kavya Production delivers high-impact, cinematic content — from Podcasts to Corporate Films, Hotel showcases to Social Media Ads.",
        cta1: { label: "Book A Shoot", to: "/booking" },
        cta2: { label: "View Our Work", to: "/gallery" },
    },
    {
        bg: "/img/banner-img/slider3.jpg",
        caption: "Cinematic Excellence",
        title: <>Premium <span className="text-primary">Visuals</span> That Drive Real Results</>,
        desc: "From luxury resort showcases to product films that convert — we craft content that makes brands stand out in a crowded world.",
        cta1: { label: "Explore Services", to: "/services" },
        cta2: { label: "Contact Us", to: "/contact" },
    },
    {
        bg: "/img/banner-img/slider2.png",
        caption: "Podcast & UGC Specialists",
        title: <>Your <span className="text-primary">Voice</span>, Our Cameras, One Great Story</>,
        desc: "Professional podcast studios and UGC setups that put your content at the forefront of today's digital landscape.",
        cta1: { label: "Start A Project", to: "/booking" },
        cta2: { label: "About Us", to: "/about" },
    },
    {
        bg: "/img/banner-img/slider4.jpg",
        caption: "Hotel & Resort Shoots",
        title: <>Breathtaking <span className="text-primary">Spaces</span>, Captured Perfectly</>,
        desc: "We transform hotels, resorts and properties into cinematic masterpieces that attract guests and elevate your brand image.",
        cta1: { label: "Book A Resort Shoot", to: "/booking" },
        cta2: { label: "See Portfolio", to: "/gallery" },
    },
    {
        bg: "/img/banner-img/slider5.jpg",
        caption: "Corporate & Office Films",
        title: <>Showcase Your <span className="text-primary">Brand</span> With Confidence</>,
        desc: "High-quality corporate films and office walkthroughs that tell the world who you are and why your brand matters.",
        cta1: { label: "Get A Quote", to: "/booking" },
        cta2: { label: "Our Services", to: "/services" },
    },
];

const Home = () => {
    return (
        <>
            {/* ============================================================
                HERO BANNER – 5 Slides (Premium Redesign)
            ============================================================ */}
            <section id="banner" className="banner--section" style={{ minHeight: '100vh', position: 'relative' }}>
                <div className="banner--slider owl-carousel" data-owl-nav="true" data-owl-dots="true" data-owl-autoplay="true" data-owl-speed="6000">
                    {bannerSlides.map((slide, i) => (
                        <div key={i} className="banner--item" data-bg-img={slide.bg}>
                            {/* Dark gradient overlay — stronger on left for readability, darker at bottom */}
                            <div style={{
                                position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                                background: 'linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 50%, transparent 100%), linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 30%)',
                                zIndex: 1
                            }}></div>

                            {/* Huge Outlined Slide Number (Cinematic Background) */}
                            <div className="slide-bg-num" style={{
                                position: 'absolute',
                                right: '5%',
                                top: '45%',
                                transform: 'translateY(-50%)',
                                fontSize: 'clamp(150px, 20vw, 350px)',
                                fontWeight: 900,
                                lineHeight: 1,
                                color: 'transparent',
                                WebkitTextStroke: '2px rgba(255,255,255,0.06)',
                                zIndex: 1,
                                pointerEvents: 'none',
                                userSelect: 'none'
                            }}>
                                0{i + 1}
                            </div>

                            <div className="vc--parent" style={{ minHeight: '100vh', position: 'relative', zIndex: 2 }}>
                                <div className="vc--child">
                                    <div className="container" style={{ position: 'relative' }}>
                                        <div className="row">
                                            <div className="col-md-9">
                                                <div className="banner--content text-white" style={{ paddingTop: '100px', paddingBottom: '100px' }}>

                                                    {/* Pill Badge */}
                                                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: 'rgba(225,169,30,0.1)', border: '1px solid rgba(225,169,30,0.4)', padding: '6px 20px', borderRadius: '50px', marginBottom: '30px', backdropFilter: 'blur(5px)' }}>
                                                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#e1a91e', display: 'inline-block', animation: 'pulse 1.5s infinite', boxShadow: '0 0 10px rgba(225,169,30,0.8)' }}></span>
                                                        <span className="text-primary fw--600 text-uppercase fs--12" style={{ letterSpacing: '3px' }}>{slide.caption}</span>
                                                    </div>

                                                    {/* Main Headline */}
                                                    <div className="banner--title ff--primary mb--30">
                                                        <h1 className="text-white" style={{
                                                            fontSize: 'clamp(42px, 5vw, 75px)',
                                                            lineHeight: '1.05',
                                                            fontWeight: 800,
                                                            margin: 0,
                                                            letterSpacing: '-1px',
                                                            textShadow: '0 5px 30px rgba(0,0,0,0.5)'
                                                        }}>
                                                            {slide.title}
                                                        </h1>
                                                    </div>

                                                    {/* Description Wrapper with Line */}
                                                    <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', marginBottom: '45px', maxWidth: '600px' }}>
                                                        <div style={{ width: '3px', height: '60px', background: 'linear-gradient(to bottom, #e1a91e, rgba(225,169,30,0.1))', borderRadius: '2px', flexShrink: 0, marginTop: '8px' }}></div>
                                                        <p className="fs--18 text-lighter" style={{ lineHeight: '1.8', margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.4)' }}>
                                                            {slide.desc}
                                                        </p>
                                                    </div>

                                                    {/* CTA Buttons */}
                                                    <div className="banner--action" style={{ display: 'flex', gap: '25px', flexWrap: 'wrap', alignItems: 'center' }}>
                                                        <Link
                                                            to={slide.cta1.to}
                                                            className="btn btn-default"
                                                            style={{
                                                                padding: '16px 45px',
                                                                fontSize: '13px',
                                                                fontWeight: 700,
                                                                letterSpacing: '2px',
                                                                textTransform: 'uppercase',
                                                                borderRadius: '30px',
                                                                boxShadow: '0 10px 30px rgba(225,169,30,0.3)',
                                                                transition: 'all 0.4s ease'
                                                            }}
                                                            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 15px 40px rgba(225,169,30,0.5)'; }}
                                                            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(225,169,30,0.3)'; }}
                                                        >
                                                            {slide.cta1.label}
                                                        </Link>
                                                        <Link
                                                            to={slide.cta2.to}
                                                            style={{
                                                                display: 'inline-flex',
                                                                alignItems: 'center',
                                                                gap: '12px',
                                                                color: '#fff',
                                                                fontSize: '13px',
                                                                fontWeight: 700,
                                                                textTransform: 'uppercase',
                                                                letterSpacing: '2px',
                                                                textDecoration: 'none',
                                                                padding: '14px 0',
                                                                borderBottom: '2px solid rgba(255,255,255,0.2)',
                                                                transition: 'color 0.3s, border-color 0.3s, transform 0.3s',
                                                            }}
                                                            onMouseEnter={e => { e.currentTarget.style.color = '#e1a91e'; e.currentTarget.style.borderColor = '#e1a91e'; e.currentTarget.querySelector('i').style.transform = 'translateX(5px)'; }}
                                                            onMouseLeave={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.querySelector('i').style.transform = 'translateX(0)'; }}
                                                        >
                                                            {slide.cta2.label} <i className="fa fa-long-arrow-right" style={{ transition: 'transform 0.3s ease' }}></i>
                                                        </Link>
                                                    </div>

                                                    {/* Trust Strip */}
                                                    <div style={{ display: 'flex', gap: '40px', marginTop: '70px', flexWrap: 'wrap', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '30px' }}>
                                                        {[
                                                            { icon: 'fa-film', text: '500+ Projects' },
                                                            { icon: 'fa-diamond', text: 'Premium Value' },
                                                            { icon: 'fa-video-camera', text: '4K / 6K Shoots' },
                                                        ].map((badge, bi) => (
                                                            <div key={bi} style={{ display: 'flex', alignItems: 'center', gap: '12px', opacity: 0.8, transition: 'opacity 0.3s' }} onMouseEnter={e => e.currentTarget.style.opacity = 1} onMouseLeave={e => e.currentTarget.style.opacity = 0.8}>
                                                                <i className={`fa ${badge.icon} text-primary`} style={{ fontSize: '18px' }}></i>
                                                                <span className="text-white fs--13 fw--600 text-uppercase" style={{ letterSpacing: '1px' }}>{badge.text}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Showreel Animated Button (Bottom Right) */}
                            <div className="hidden-xs" style={{
                                position: 'absolute', bottom: '60px', right: '6%', zIndex: 10,
                                display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer'
                            }} onClick={() => window.open('/gallery', '_self')}>
                                <span className="text-uppercase fw--700 fs--12 text-white" style={{ letterSpacing: '2px' }}>Play<br />Showreel</span>
                                <div style={{
                                    width: '75px', height: '75px', borderRadius: '50%', border: '1px solid rgba(225,169,30,0.4)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
                                    transition: 'all 0.4s ease'
                                }} onMouseEnter={e => { e.currentTarget.style.background = '#e1a91e'; e.currentTarget.style.borderColor = '#e1a91e'; e.currentTarget.querySelector('i').style.color = '#fff'; e.currentTarget.previousSibling.style.color = '#e1a91e'; }} onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(225,169,30,0.4)'; e.currentTarget.querySelector('i').style.color = '#e1a91e'; e.currentTarget.previousSibling.style.color = '#fff'; }}>
                                    <div style={{ position: 'absolute', inset: -8, border: '1px dashed rgba(255,255,255,0.2)', borderRadius: '50%', animation: 'spin 15s linear infinite' }}></div>
                                    <i className="fa fa-play text-primary" style={{ fontSize: '20px', marginLeft: '5px', transition: 'color 0.4s' }}></i>
                                </div>
                            </div>

                            {/* Vertical Social Links (Right Edge) */}
                            <div className="hidden-sm hidden-xs" style={{
                                position: 'absolute', right: '40px', top: '50%', transform: 'translateY(-50%)',
                                display: 'flex', flexDirection: 'column', gap: '40px', zIndex: 10, alignItems: 'center'
                            }}>
                                <div style={{ width: '1px', height: '80px', background: 'rgba(255,255,255,0.2)' }}></div>
                                {['INSTAGRAM', 'YOUTUBE', 'FACEBOOK'].map((soc, si) => (
                                    <a
                                        key={si}
                                        href={
                                            soc === 'INSTAGRAM'
                                                ? 'https://www.instagram.com/kavyaproductions/?hl=en'
                                                : soc === 'FACEBOOK'
                                                    ? 'https://www.facebook.com/profile.php?id=61577655184961'
                                                    : soc === 'YOUTUBE'
                                                        ? 'https://www.youtube.com/' // apna YouTube link yaha daalna
                                                        : '#'
                                        }
                                        target={
                                            soc === 'INSTAGRAM' || soc === 'FACEBOOK' || soc === 'YOUTUBE'
                                                ? "_blank"
                                                : "_self"
                                        }
                                        rel={
                                            soc === 'INSTAGRAM' || soc === 'FACEBOOK' || soc === 'YOUTUBE'
                                                ? "noopener noreferrer"
                                                : ""
                                        }
                                        style={{
                                            color: 'rgba(255,255,255,0.6)',
                                            fontSize: '11px',
                                            fontWeight: 600,
                                            letterSpacing: '3px',
                                            writingMode: 'vertical-rl',
                                            transform: 'rotate(180deg)',
                                            textDecoration: 'none',
                                            transition: 'all 0.3s ease'
                                        }}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.color = '#e1a91e';
                                            e.currentTarget.style.letterSpacing = '5px';
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
                                            e.currentTarget.style.letterSpacing = '3px';
                                        }}
                                    >
                                        {soc}
                                    </a>
                                ))}
                                <div style={{ width: '1px', height: '80px', background: 'rgba(255,255,255,0.2)' }}></div>
                            </div>

                            {/* Scroll Down Indicator */}
                            {i === 0 && (
                                <div className="hidden-xs" style={{
                                    position: 'absolute', bottom: '40px', left: '50px',
                                    zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px'
                                }}>
                                    <span className="text-white fs--11 fw--700 text-uppercase" style={{ letterSpacing: '3px', writingMode: 'vertical-rl' }}>Scroll Down</span>
                                    <div style={{ width: '2px', height: '50px', background: 'linear-gradient(to bottom, #e1a91e, rgba(225,169,30,0))', borderRadius: '2px' }}></div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* ============================================================
                CREATIVE CONTENT SOLUTIONS (High-End Fresh Editorial Design)
            ============================================================ */}
            <section className="section pb--100 pt--120" style={{ backgroundColor: '#fff', position: 'relative', overflow: 'hidden' }}>
                <div className="container">
                    {/* Balanced Header */}
                    <div className="row mb--80">
                        <div className="col-md-12 text-center">
                            <div style={{ display: 'inline-block', marginBottom: '15px' }}>
                                <span style={{ color: '#e1a91e', fontSize: '11px', fontWeight: '900', textTransform: 'uppercase', letterSpacing: '6px', display: 'block' }}>Production Excellence</span>
                                <div style={{ height: '2px', width: '40px', background: '#e1a91e', margin: '15px auto 0' }}></div>
                            </div>
                            <h2 style={{
                                fontSize: 'clamp(38px, 4.5vw, 65px)',
                                fontWeight: '900',
                                color: '#111',
                                letterSpacing: '-3px',
                                lineHeight: '0.95',
                                marginBottom: '25px'
                            }}>
                                Creative Content <br />
                                <span style={{ color: '#e1a91e', fontWeight: '400', fontStyle: 'italic', fontFamily: 'Georgia, serif' }}>Solutions.</span>
                            </h2>
                            <p style={{ maxWidth: '650px', margin: '0 auto', color: '#555', fontSize: '16px', lineHeight: '1.9', fontWeight: '400' }}>
                                We architect visual narratives that command attention and drive engagement. From intimate studio sets to high-impact global showcases, we define the future of brand storytelling.
                            </p>
                        </div>
                    </div>

                    {/* Fresh Editorial Grid (Asymmetric & Dynamic) */}
                    <div className="row">
                        {[
                            { name: "Podcast Shoot", img: "/img/banner-img/podcastshoot.jpg", cat: "Studio Recording", tag: "Live Audio", height: '580px', offset: '0px' },
                            { name: "UGC Video Ads", img: "/img/portfolio-img/podcastshhot.jpg", cat: "Social Media Ads", tag: "Authentic", height: '500px', offset: '40px' },
                            { name: "Corporate Films", img: "/img/portfolio-img/01.jpg", cat: "Business Story", tag: "Executive", height: '580px', offset: '0px' },
                            { name: "Product Shoot", img: "/img/portfolio-img/hotelshoot.jpeg", cat: "Visual Marketing", tag: "Cinematic", height: '500px', offset: '40px' },
                        ].map((item, i) => (
                            <div key={i} className="col-lg-3 col-md-6 editorial-row-card" style={{ marginTop: item.offset, marginBottom: '60px' }}>
                                <Link to="/gallery" style={{ display: 'block', textDecoration: 'none', position: 'relative' }}
                                    onMouseEnter={e => {
                                        const card = e.currentTarget;
                                        card.querySelector('.editorial-img').style.transform = 'scale(1.1)';
                                        card.querySelector('.editorial-overlay').style.background = 'rgba(0,0,0,0.2)';
                                        card.querySelector('.editorial-label').style.transform = 'translateY(-15px)';
                                        card.querySelector('.editorial-label').style.backgroundColor = '#fff';
                                        card.querySelector('.editorial-label h3').style.color = '#000';
                                        card.querySelector('.editorial-num').style.opacity = '1';
                                        card.querySelector('.editorial-num').style.transform = 'translateX(0)';
                                        card.querySelector('.action-dot').style.transform = 'scale(1.2) rotate(45deg)';
                                    }}
                                    onMouseLeave={e => {
                                        const card = e.currentTarget;
                                        card.querySelector('.editorial-img').style.transform = 'scale(1)';
                                        card.querySelector('.editorial-overlay').style.background = 'rgba(0,0,0,0.45)';
                                        card.querySelector('.editorial-label').style.transform = 'translateY(0)';
                                        card.querySelector('.editorial-label').style.backgroundColor = 'rgba(255,255,255,0.06)';
                                        card.querySelector('.editorial-label h3').style.color = '#fff';
                                        card.querySelector('.editorial-num').style.opacity = '0.3';
                                        card.querySelector('.editorial-num').style.transform = 'translateX(10px)';
                                        card.querySelector('.action-dot').style.transform = 'scale(1) rotate(0deg)';
                                    }}
                                >
                                    {/* Large Vertical Number Indicator */}
                                    <div className="editorial-num" style={{
                                        position: 'absolute', top: '10px', left: '-25px',
                                        fontSize: '100px', fontWeight: '900',
                                        opacity: '0.3', zIndex: 1, lineHeight: 1,
                                        transition: 'all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)',
                                        transform: 'translateX(10px)',
                                        pointerEvents: 'none',
                                        WebkitTextStroke: '1px #e1a91e',
                                        color: 'transparent',
                                        fontFamily: 'arial'
                                    }}>
                                        0{i + 1}
                                    </div>

                                    {/* Main Image Container */}
                                    <div style={{
                                        height: item.height, width: '100%',
                                        borderRadius: '8px', overflow: 'hidden',
                                        position: 'relative',
                                        backgroundColor: '#111',
                                        boxShadow: '0 30px 60px rgba(0,0,0,0.12)'
                                    }}>
                                        <img className="editorial-img" src={item.img} alt={item.name} style={{
                                            width: '100%', height: '100%', objectFit: 'cover',
                                            transition: 'transform 1.8s cubic-bezier(0.2, 0.8, 0.2, 1)'
                                        }} />

                                        {/* Gradient & Grain Overlay */}
                                        <div className="editorial-overlay" style={{
                                            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                                            background: 'rgba(0,0,0,0.45)',
                                            transition: 'all 0.5s ease'
                                        }}></div>

                                        {/* Cinematic Tag */}
                                        <div style={{
                                            position: 'absolute', top: '30px', right: '30px',
                                            background: '#e1a91e', color: '#000',
                                            padding: '5px 15px', fontSize: '10px', fontWeight: '900',
                                            textTransform: 'uppercase', letterSpacing: '3px',
                                            borderRadius: '2px', zIndex: 2
                                        }}>{item.tag}</div>
                                    </div>

                                    {/* Floating Glassmorphism Label */}
                                    <div className="editorial-label" style={{
                                        position: 'absolute', bottom: '50px', left: '25px', right: '25px',
                                        backgroundColor: 'rgba(255,255,255,0.06)',
                                        backdropFilter: 'blur(25px) saturate(180%)',
                                        padding: '40px 30px',
                                        borderRadius: '4px',
                                        border: '1px solid rgba(255,255,255,0.15)',
                                        transition: 'all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)',
                                        zIndex: 10
                                    }}>
                                        <h3 style={{
                                            color: '#fff', fontSize: '24px', fontWeight: '900',
                                            margin: '0 0 12px 0', letterSpacing: '-1px',
                                            transition: 'color 0.4s ease'
                                        }}>{item.name}</h3>
                                        <div style={{ height: '2px', width: '35px', background: '#e1a91e', marginBottom: '20px' }}></div>
                                        <p style={{
                                            color: '#e1a91e',
                                            fontSize: '11px', textTransform: 'uppercase',
                                            fontWeight: '800', letterSpacing: '4px', margin: 0
                                        }}>{item.cat}</p>
                                    </div>

                                    {/* Interactive Action Icon */}
                                    <div className="action-dot" style={{
                                        position: 'absolute', bottom: '-20px', right: '45px',
                                        width: '45px', height: '45px', background: '#e1a91e',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        borderRadius: '50%', boxShadow: '0 15px 30px rgba(225,169,30,0.4)',
                                        zIndex: 11, transition: 'all 0.5s cubic-bezier(0.2, 0.8, 0.2, 1)'
                                    }}>
                                        <i className="fa fa-arrow-right" style={{ color: '#000', fontSize: '16px' }}></i>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================================================
                POST-HERO ABOUT SECTION (Vertically Balanced Content)
            ============================================================ */}
            <section className="about-studio-intro" style={{ padding: '80px 0 60px', backgroundColor: '#fff', overflow: 'hidden' }}>
                <div className="container">
                    <div className="row">

                        {/* LEFT COLUMN: Balanced Stack */}
                        <div className="col-md-3 hidden-sm hidden-xs">
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }}>
                                <div style={{
                                    aspectRatio: '1/1', borderRadius: '12px', overflow: 'hidden',
                                    boxShadow: '0 15px 35px rgba(0,0,0,0.06)'
                                }}>
                                    <img src="/img/banner-img/podcastshoot.jpg" alt="Capture 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{
                                    aspectRatio: '1/1', borderRadius: '12px', overflow: 'hidden',
                                    boxShadow: '0 15px 35px rgba(0,0,0,0.06)'
                                }}>
                                    <img src="/img/portfolio-img/prtfl.png" alt="Capture 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                            </div>
                        </div>

                        {/* CENTER COLUMN: Perfectly Balanced Text content */}
                        <div className="col-md-6 text-center" style={{ padding: '40px 30px' }}>
                            <div className="content-wrap" style={{ maxWidth: '580px', margin: '0 auto', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center' }}>

                                {/* Micro Subtitle with Custom Wavy Line */}
                                <div style={{ marginBottom: '35px', display: 'inline-block' }}>
                                    <span style={{
                                        color: '#e1a91e', fontSize: '13px', fontWeight: '700',
                                        textTransform: 'uppercase', display: 'block', position: 'relative',
                                        letterSpacing: '3px'
                                    }}>
                                        Photo Studio
                                        <div style={{
                                            height: '4px', width: '100%', marginTop: '8px',
                                            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='6' viewBox='0 0 40 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 3C5 0 5 6 10 3C15 0 15 6 20 3C25 0 25 6 30 3C35 0 35 6 40 3' stroke='%23e1a91e' stroke-width='2'/%3E%3C/svg%3E")`,
                                            backgroundRepeat: 'repeat-x',
                                            opacity: 0.6
                                        }}></div>
                                    </span>
                                </div>

                                {/* Main Headline (Balanced Typography) */}
                                <h2 style={{
                                    fontSize: 'clamp(30px, 3.5vw, 40px)',
                                    fontWeight: '700',
                                    color: '#222',
                                    lineHeight: '1.25',
                                    marginBottom: '35px',
                                    fontFamily: '"DM Sans", sans-serif',
                                    letterSpacing: '-1px'
                                }}>
                                    We Love to Capture Beauty, <br /> Emotions and Magic <br /> Moments from Your Events
                                </h2>

                                {/* Paragraph (Balanced Spacing) */}
                                <p style={{
                                    fontSize: '15px',
                                    color: '#777',
                                    lineHeight: '1.9',
                                    marginBottom: '45px',
                                    fontWeight: '400',
                                    padding: '0 10px'
                                }}>
                                    We love photography and travel for meeting new beautiful people all over the world. Propriae voluptaria dissentias nam ei, posse diceret inciderit cum ut, gubergren sadipscing ei vim. Ancillae torquatos in nec, impetus nostrum.
                                </p>

                                {/* Action Button (Refined Minimalism) */}
                                <div>
                                    <Link to="/contact" className="btn" style={{
                                        backgroundColor: '#e1a91e',
                                        color: '#fff',
                                        padding: '14px 40px',
                                        borderRadius: '4px',
                                        fontSize: '14px',
                                        fontWeight: '700',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        transition: 'all 0.3s ease',
                                        boxShadow: '0 10px 20px rgba(225,169,30,0.2)'
                                    }}
                                        onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#c4921a'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                                        onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#e1a91e'; e.currentTarget.style.transform = 'translateY(0)'; }}
                                    >
                                        Read More <i className="fa fa-angle-right"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: Balanced Stack */}
                        <div className="col-md-3 hidden-sm hidden-xs">
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }}>
                                <div style={{
                                    aspectRatio: '1/1', borderRadius: '12px', overflow: 'hidden',
                                    boxShadow: '0 15px 35px rgba(0,0,0,0.06)'
                                }}>
                                    <img src="/img/portfolio-img/vdo.jpg" alt="Capture 3" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{
                                    aspectRatio: '1/1', borderRadius: '12px', overflow: 'hidden',
                                    boxShadow: '0 15px 35px rgba(0,0,0,0.06)'
                                }}>
                                    <img src="/img/portfolio-img/vdosht.jpg" alt="Capture 4" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section className="section" style={{
                position: 'relative',
                padding: '120px 0',
                backgroundColor: '#050505',
                overflow: 'hidden'
            }}>
                {/* Floating Heritage Text (Vertical) */}
                <div className="hidden-xs hidden-sm" style={{
                    position: 'absolute', left: '40px', top: '50%', transform: 'translateY(-50%) rotate(-90deg)',
                    color: 'rgba(255,255,255,0.03)', fontSize: '80px', fontWeight: '950',
                    letterSpacing: '20px', whiteSpace: 'nowrap', pointerEvents: 'none', zIndex: 1
                }}>
                    ESTD 2012
                </div>

                {/* Cinematic Background Elements */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundImage: 'url(/img/banner-img/slider5.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed',
                    opacity: 0.12,
                    filter: 'grayscale(1) brightness(0.5)'
                }}></div>
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'radial-gradient(circle at 30% 50%, rgba(225,169,30,0.08) 0%, transparent 60%), linear-gradient(to bottom, #050505 0%, transparent 50%, #050505 100%)'
                }}></div>

                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="row" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>

                        <div className="col-lg-5 col-md-12 text-center text-lg-left" style={{ marginBottom: '60px', position: 'relative' }}>
                            {/* Decorative Background Number */}
                            <div style={{ position: 'absolute', top: '-40px', left: '-20px', fontSize: '150px', fontWeight: '950', color: 'rgba(225,169,30,0.03)', zIndex: -1, lineHeight: 1 }}>
                                02
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px', justifyContent: 'center', '@media (minWidth: 992px)': { justifyContent: 'flex-start' } }} className="justify-center lg:justify-start">
                                <div style={{ width: '30px', height: '2px', backgroundColor: '#e1a91e' }}></div>
                                <span style={{
                                    color: '#e1a91e', fontSize: '11px', textTransform: 'uppercase',
                                    letterSpacing: '6px', fontWeight: '900'
                                }}>
                                    The Visual Boutique
                                </span>
                            </div>

                            <h2 style={{
                                fontSize: 'clamp(40px, 6vw, 72px)', color: '#fff',
                                fontWeight: '950', lineHeight: '0.95', marginBottom: '35px', letterSpacing: '-4px'
                            }}>
                                Bringing Your <br />Vision To The <br />
                                <span style={{
                                    background: 'linear-gradient(to bottom, #fff 40%, #e1a91e 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    display: 'inline-block'
                                }}>BIG SCREEN.</span>
                            </h2>

                            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '17px', lineHeight: '1.8', marginBottom: '50px', fontWeight: '400', maxWidth: '500px' }} className="mx-auto lg:mx-0">
                                Boutique sanctuary for high-end visual storytelling. We curate a limited number of projects to ensure every frame meets rigorous legacy standards.
                            </p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '25px', justifyContent: 'center', '@media (minWidth: 992px)': { justifyContent: 'flex-start' } }} className="justify-center lg:justify-start">
                                <Link to="/gallery" style={{
                                    backgroundColor: '#e1a91e', color: '#000', borderRadius: '2px',
                                    padding: '24px 45px', fontSize: '12px', textTransform: 'uppercase',
                                    letterSpacing: '4px', fontWeight: '950', border: 'none',
                                    display: 'inline-flex', alignItems: 'center', gap: '15px', textDecoration: 'none',
                                    transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)'
                                }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(225,169,30,0.3)'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}>
                                    View Reel <i className="fa fa-play" style={{ fontSize: '10px' }}></i>
                                </Link>

                                <Link to="/about" style={{
                                    backgroundColor: 'transparent', color: '#fff', borderRadius: '2px',
                                    padding: '24px 0', fontSize: '12px', textTransform: 'uppercase',
                                    letterSpacing: '4px', fontWeight: '900', borderBottom: '1px solid rgba(225,169,30,0.5)',
                                    display: 'inline-flex', alignItems: 'center', gap: '12px', textDecoration: 'none',
                                    transition: 'all 0.3s ease'
                                }} onMouseEnter={e => { e.currentTarget.style.color = '#e1a91e'; e.currentTarget.style.borderBottomColor = '#e1a91e'; }} onMouseLeave={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderBottomColor = 'rgba(225,169,30,0.5)'; }}>
                                    THE LEGACY <i className="fa fa-long-arrow-right"></i>
                                </Link>
                            </div>

                        </div>

                        {/* Interactive Video Play Area — High Precision Design */}
                        <div className="col-lg-6 col-md-12 col-lg-offset-1">
                            <div style={{ position: 'relative', padding: '20px' }}>
                                {/* Artistic L-Bracket Accents */}
                                <div style={{ position: 'absolute', top: 0, left: 0, width: '40px', height: '40px', borderTop: '2px solid #e1a91e', borderLeft: '2px solid #e1a91e' }}></div>
                                <div style={{ position: 'absolute', bottom: 0, right: 0, width: '40px', height: '40px', borderBottom: '2px solid #e1a91e', borderRight: '2px solid #e1a91e' }}></div>

                                <div style={{
                                    position: 'relative', width: '100%',
                                    aspectRatio: '16/9', borderRadius: '0px', overflow: 'hidden',
                                    boxShadow: '0 60px 120px rgba(0,0,0,0.9)',
                                    cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }} className="showreel-container-v3"
                                    onMouseEnter={e => {
                                        e.currentTarget.querySelector('.play-btn-main').style.transform = 'scale(1.1)';
                                        e.currentTarget.querySelector('.bg-img-v3').style.transform = 'scale(1.1) rotate(1deg)';
                                        e.currentTarget.querySelector('.bg-img-v3').style.filter = 'grayscale(0) brightness(0.7)';
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.querySelector('.play-btn-main').style.transform = 'scale(1)';
                                        e.currentTarget.querySelector('.bg-img-v3').style.transform = 'scale(1) rotate(0deg)';
                                        e.currentTarget.querySelector('.bg-img-v3').style.filter = 'grayscale(0.4) brightness(0.4)';
                                    }}
                                    onClick={() => window.open('/gallery', '_self')}
                                >
                                    {/* High Contrast Background */}
                                    <img src="/img/portfolio-img/prtfolio1.jpg" alt="Cinema" className="bg-img-v3" style={{
                                        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, width: '100%', height: '100%', objectFit: 'cover',
                                        filter: 'grayscale(0.4) brightness(0.4)',
                                        transition: 'all 1.2s cubic-bezier(0.19, 1, 0.22, 1)'
                                    }} />

                                    {/* Visual Information Overlay */}
                                    <div style={{ position: 'absolute', top: '30px', left: '30px', color: '#fff', fontSize: '9px', fontWeight: '900', letterSpacing: '3px', textTransform: 'uppercase', opacity: 0.6 }}>
                                        <span style={{ color: '#e1a91e' }}>●</span> RECENT_WORKS // 2026
                                    </div>

                                    {/* Minimalist Professional Play Button */}
                                    <div className="play-btn-main" style={{
                                        width: '100px', height: '100px', border: '1px solid rgba(255,255,255,0.2)',
                                        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        zIndex: 10, transition: 'all 0.6s cubic-bezier(0.19, 1, 0.22, 1)', position: 'relative',
                                        backgroundColor: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(10px)'
                                    }}>
                                        <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: '#e1a91e', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <i className="fa fa-play" style={{ fontSize: '16px', color: '#000', marginLeft: '4px' }}></i>
                                        </div>
                                    </div>

                                    {/* Metadata Label */}
                                    <div style={{ position: 'absolute', bottom: '30px', right: '30px', textAlign: 'right' }}>
                                        <div style={{ color: '#fff', fontSize: '10px', fontWeight: '900', letterSpacing: '2px' }}>ULTRA 8K RESOLUTION</div>
                                        <div style={{ color: '#e1a91e', fontSize: '8px', fontWeight: '700', marginTop: '4px' }}>RAW CINEMATIC UNIT</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            {/* ============================================================
                SERVICES SHOWCASE (Polished Modern Agency Layout)
            ============================================================ */}
            <section className="section bg-white" style={{ padding: '110px 0' }}>
                <div className="container">
                    <div className="row">

                        {/* Left Column: Polished Editorial Text */}
                        <div className="col-md-5" style={{ paddingRight: '40px', marginBottom: '50px' }}>
                            <span style={{ color: '#e1a91e', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '2.5px', fontWeight: '800', display: 'block', marginBottom: '15px' }}>
                                Premium Production
                            </span>

                            <h2 style={{ fontSize: '42px', fontWeight: '800', color: '#111', lineHeight: '1.2', marginBottom: '25px', letterSpacing: '-1px' }}>
                                Crafted With Cinematic Excellence.
                            </h2>

                            {/* Elegant Title Separator */}
                            <div style={{ width: '65px', height: '4px', background: '#e1a91e', marginBottom: '30px', borderRadius: '2px' }}></div>

                            <p style={{ color: '#555', fontSize: '16.5px', lineHeight: '1.8', marginBottom: '20px', fontWeight: '400' }}>
                                We are passionate about capturing the true essence of your brand's story. Media production is more than just an art—it is a powerful tool for preserving personalities, showcasing luxury, and forging heartfelt connections.
                            </p>

                            <p style={{ color: '#777', fontSize: '15.5px', lineHeight: '1.8', marginBottom: '45px', fontWeight: '400' }}>
                                Whether it's a high-end corporate film, an authentic UGC social campaign, or a breathtaking resort showcase, our highly skilled team brings technical mastery and artistic vision to make your business absolutely unforgettable.
                            </p>

                            {/* Premium Interative Button */}
                            <Link to="/about" style={{
                                backgroundColor: '#111', color: '#fff', borderRadius: '4px', padding: '16px 40px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '700', border: 'none', transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)', display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                            }} onMouseEnter={e => {
                                e.currentTarget.style.backgroundColor = '#e1a91e';
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 15px 35px rgba(225,169,30,0.3)';
                                e.currentTarget.querySelector('i').style.transform = 'translateX(5px)';
                            }} onMouseLeave={e => {
                                e.currentTarget.style.backgroundColor = '#111';
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                                e.currentTarget.querySelector('i').style.transform = 'translateX(0)';
                            }}>
                                Read More <i className="fa fa-long-arrow-right" style={{ transition: 'transform 0.3s ease' }}></i>
                            </Link>
                        </div>

                        {/* Right Column: overlapping Image Collage */}
                        <div className="col-lg-7 col-md-12">
                            <div style={{ position: 'relative', height: '650px', width: '100%', margin: '0 auto', maxWidth: '600px' }}>

                                {/* Main Background Image (Back right) */}
                                <div style={{ position: 'absolute', right: '0', top: '0', width: '70%', height: '80%', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', zIndex: 1, backgroundColor: '#f0f0f0' }}>
                                    <img src="/img/portfolio-img/prtfolio2.jpg" alt="Production Set" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>

                                {/* Secondary Image (Front left overlapping) */}
                                <div style={{ position: 'absolute', left: '0', bottom: '0', width: '60%', height: '65%', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.15)', border: '12px solid #fff', zIndex: 2, backgroundColor: '#f0f0f0' }}>
                                    <img src="/img/portfolio-img/02.jpg" alt="Cinematic Edit" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    {/* Subtle Image Overlay */}
                                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 50%)' }}></div>
                                </div>

                                {/* Floating Experience Badge */}
                                <div style={{ position: 'absolute', right: '40%', top: '25%', width: '140px', height: '140px', borderRadius: '50%', background: 'linear-gradient(135deg, #e1a91e 0%, #c48c08 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: '0 15px 35px rgba(225,169,30,0.4)', zIndex: 3, border: '6px solid #fff' }}>
                                    <span style={{ fontSize: '38px', fontWeight: '900', lineHeight: '1', letterSpacing: '-1px' }}>1K+</span>
                                    <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '700', marginTop: '6px', textAlign: 'center' }}>Projects<br />Delivered</span>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section id="services" className="section pt--80 pb--80" data-bg-img="/img/services-img/bg.jpg" data-overlay="0.20">
                <div className="container">
                    <div className="section--title pb--60 text-center lines--white">
                        <p className="text-primary text-uppercase fw--600 fs--14 ls--2 mb--10">What We Do</p>
                        <h2 className="h1 text-white" style={{ fontSize: '42px' }}>Our Production Services</h2>
                        <p className="text-lighter mt--15 fs--17">Tailored solutions for every creative need</p>
                    </div>
                    <div className="row">
                        {services.map((svc, i) => (
                            <div key={i} className="col-md-4 col-sm-6 pb--40">
                                <div className="service--card text-center" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '40px 30px', borderRadius: '12px', backdropFilter: 'blur(10px)', transition: 'all 0.3s ease' }}>
                                    <div className="icon text-primary mb--20" style={{ fontSize: '42px' }}>
                                        <i className={`fa ${svc.icon}`}></i>
                                    </div>
                                    <h3 className="h5 text-white text-uppercase mb--15" style={{ letterSpacing: '1px' }}>{svc.title}</h3>
                                    <p className="text-lighter fs--15" style={{ lineHeight: '1.8' }}>{svc.desc}</p>
                                    <div className="mt--20">
                                        <Link to={`/services/${svc.slug}`} className="btn-link text-primary fs--14 text-uppercase fw--600">Book This <i className="fa fa-long-arrow-right ml--5"></i></Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center pt--20">
                        <Link to="/services" className="btn btn-default px--50">View All Services</Link>
                    </div>
                </div>
            </section>

            {/* ============================================================
                PORTFOLIO / GALLERY SECTION (Fresh Polished & Clean)
            ============================================================ */}
            <section id="portfolio" className="section" style={{ padding: '100px 0', backgroundColor: '#f9f9f9' }}>
                <div className="container">

                    {/* Clean Minimal Heading */}
                    <div className="row text-center" style={{ marginBottom: '65px' }}>
                        <div className="col-md-12">
                            <span style={{ color: '#e1a91e', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: '800', display: 'block', marginBottom: '10px' }}>
                                Outstanding Work
                            </span>
                            <h2 style={{ fontSize: '42px', fontWeight: '800', color: '#111', margin: '0 0 15px', letterSpacing: '-1px' }}>
                                Latest Productions
                            </h2>
                            <div style={{ width: '50px', height: '3px', background: '#e1a91e', margin: '0 auto', borderRadius: '2px' }}></div>
                        </div>
                    </div>

                    {/* Fresh Framed Grid */}
                    <div className="row" style={{ display: 'flex', flexWrap: 'wrap', rowGap: '40px' }}>
                        {portfolioItems.map((item, i) => (
                            <div key={i} className="col-lg-4 col-md-6 col-sm-12">
                                <Link to="/gallery" className="portfolio-card-fresh" style={{
                                    display: 'block',
                                    backgroundColor: '#fff',
                                    borderRadius: '20px',
                                    padding: '15px',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.04)',
                                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                    textDecoration: 'none'
                                }} onMouseEnter={e => {
                                    e.currentTarget.style.transform = 'translateY(-12px)';
                                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.08)';
                                    e.currentTarget.querySelector('.port-img-fresh').style.transform = 'scale(1.05)';
                                    e.currentTarget.querySelector('.title-arrow').style.transform = 'translateX(5px)';
                                    e.currentTarget.querySelector('.title-arrow').style.color = '#e1a91e';
                                }} onMouseLeave={e => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.04)';
                                    e.currentTarget.querySelector('.port-img-fresh').style.transform = 'scale(1)';
                                    e.currentTarget.querySelector('.title-arrow').style.transform = 'translateX(0)';
                                    e.currentTarget.querySelector('.title-arrow').style.color = '#ccc';
                                }}>
                                    {/* Image Container with Inner Radius */}
                                    <div style={{ overflow: 'hidden', borderRadius: '14px', aspectRatio: '4/3', marginBottom: '20px', position: 'relative' }}>
                                        <img src={item.img} alt={item.title} className="port-img-fresh" style={{
                                            width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease'
                                        }} />

                                        {/* Play icon badge */}
                                        <div style={{ position: 'absolute', top: '15px', right: '15px', width: '36px', height: '36px', backgroundColor: 'rgba(255,255,255,0.9)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
                                            <i className="fa fa-play" style={{ color: '#e1a91e', fontSize: '12px', marginLeft: '2px' }}></i>
                                        </div>
                                    </div>

                                    {/* Clean Text Layout */}
                                    <div style={{ padding: '0 10px 10px' }}>
                                        <span style={{ color: '#88b2ba', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '6px', display: 'block' }}>
                                            {item.cat}
                                        </span>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <h3 style={{ color: '#111', fontSize: '18px', fontWeight: '800', margin: '0' }}>
                                                {item.title}
                                            </h3>
                                            <i className="fa fa-arrow-right title-arrow" style={{ color: '#ccc', fontSize: '14px', transition: 'all 0.3s ease' }}></i>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>

                    {/* Clean Outline Button */}
                    <div className="row text-center" style={{ marginTop: '55px' }}>
                        <div className="col-md-12">
                            <Link to="/gallery" style={{
                                backgroundColor: '#fff', color: '#111', borderRadius: '50px', padding: '15px 40px', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '700', border: '2px solid #eaeaea', transition: 'all 0.3s ease', display: 'inline-block', textDecoration: 'none', boxShadow: '0 5px 15px rgba(0,0,0,0.02)'
                            }} onMouseEnter={e => {
                                e.currentTarget.style.backgroundColor = '#111';
                                e.currentTarget.style.color = '#fff';
                                e.currentTarget.style.borderColor = '#111';
                                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
                            }} onMouseLeave={e => {
                                e.currentTarget.style.backgroundColor = '#fff';
                                e.currentTarget.style.color = '#111';
                                e.currentTarget.style.borderColor = '#eaeaea';
                                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.02)';
                            }}>
                                Explore Full Gallery
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================================================
                COUNTER / STATS SECTION
            ============================================================ */}
            {/* ============================================================
                COUNTER / STATS SECTION (High-End Cinematic Style)
            ============================================================ */}
            <section className="section" style={{
                padding: '120px 0',
                position: 'relative',
                backgroundColor: '#000',
                overflow: 'hidden'
            }}>
                {/* Background Imaging with Parallax Effect (Simulated via fixed) */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundImage: 'url(/img/counter-img/bg.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed',
                    opacity: 0.25,
                    filter: 'blur(2px)'
                }}></div>
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'linear-gradient(to right, #000 0%, transparent 50%, #000 100%), linear-gradient(to bottom, #000, transparent, #000)'
                }}></div>

                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                    <div className="row" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {[
                            { count: "500", label: "Projects Delivered", icon: "fa-film", sub: "Global Excellence" },
                            { count: "200", label: "Happy Brands", icon: "fa-camera-retro", sub: "Trusted Partners" },
                            { count: "25", label: "States Covered", icon: "fa-globe", sub: "Indian Presence" },
                            { count: "12", label: "Years Experience", icon: "fa-trophy", sub: "Legacy of Art" },
                        ].map((stat, i) => (
                            <div key={i} className="col-md-3 col-sm-6" style={{ marginBottom: '40px' }}>
                                <div style={{
                                    padding: '45px 30px',
                                    textAlign: 'center',
                                    backgroundColor: 'rgba(255,255,255,0.02)',
                                    backdropFilter: 'blur(10px)',
                                    border: '1px solid rgba(225,169,30,0.1)',
                                    borderRadius: '8px',
                                    transition: 'all 0.5s cubic-bezier(0.19, 1, 0.22, 1)'
                                }} onMouseEnter={e => {
                                    e.currentTarget.style.backgroundColor = 'rgba(225,169,30,0.05)';
                                    e.currentTarget.style.borderColor = 'rgba(225,169,30,0.4)';
                                    e.currentTarget.style.transform = 'translateY(-8px)';
                                    e.currentTarget.querySelector('.stat-icon').style.transform = 'scale(1.2) rotate(10deg)';
                                    e.currentTarget.querySelector('.stat-icon').style.color = '#fff';
                                }} onMouseLeave={e => {
                                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.02)';
                                    e.currentTarget.style.borderColor = 'rgba(225,169,30,0.1)';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.querySelector('.stat-icon').style.transform = 'scale(1) rotate(0deg)';
                                    e.currentTarget.querySelector('.stat-icon').style.color = '#e1a91e';
                                }}>
                                    <div className="stat-icon" style={{
                                        color: '#e1a91e',
                                        fontSize: '42px',
                                        marginBottom: '30px',
                                        transition: 'all 0.4s ease'
                                    }}>
                                        <i className={`fa ${stat.icon}`}></i>
                                    </div>
                                    <h2 style={{
                                        fontSize: '60px',
                                        color: '#fff',
                                        fontWeight: '950',
                                        margin: '0 0 5px',
                                        letterSpacing: '-2px',
                                        lineHeight: 1
                                    }}>
                                        {stat.count}<span style={{ color: '#e1a91e', fontSize: '32px' }}>+</span>
                                    </h2>
                                    <p style={{
                                        color: '#e1a91e',
                                        fontSize: '11px',
                                        fontWeight: '900',
                                        textTransform: 'uppercase',
                                        letterSpacing: '3px',
                                        marginBottom: '4px'
                                    }}>
                                        {stat.label}
                                    </p>
                                    <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: '9px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '2px' }}>
                                        {stat.sub}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================================================
                WHY CHOOSE US (High-End Gallery & Editorial Style)
            ============================================================ */}
            <section className="section" style={{ padding: '140px 0', backgroundColor: '#ffffff' }}>
                <div className="container">
                    <div className="row">

                        {/* Left Side: Editorial Typography & Minimal List */}
                        <div className="col-md-5" style={{ paddingRight: '5%', zIndex: 2, marginBottom: '50px' }}>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
                                <div style={{ width: '50px', height: '1px', backgroundColor: '#111' }}></div>
                                <span style={{
                                    color: '#111',
                                    fontSize: '11px',
                                    textTransform: 'uppercase',
                                    letterSpacing: '3px',
                                    fontWeight: '700'
                                }}>Why Choose Us</span>
                            </div>

                            <h2 style={{
                                fontSize: 'clamp(42px, 5vw, 65px)',
                                fontWeight: '900',
                                color: '#000',
                                lineHeight: '1.05',
                                marginBottom: '35px',
                                letterSpacing: '-2px',
                            }}>
                                The Kavya<br />
                                <span style={{ color: '#e1a91e', fontWeight: '400', fontStyle: 'italic', fontFamily: 'Georgia, serif' }}>Difference.</span>
                            </h2>

                            <p style={{ color: '#555', fontSize: '15px', lineHeight: '1.9', marginBottom: '50px', fontWeight: '400' }}>
                                We go beyond capturing frames. We meticulously study your brand to craft visual stories that connect emotionally, resonate deeply, and drive tangible results.
                            </p>

                            {/* Minimalist Feature List with thin borders */}
                            <div style={{ borderTop: '1px solid #eaeaea' }}>
                                {[
                                    { num: "01", title: "4K Cinema Equipment", desc: "State-of-the-art cameras and stabilizers." },
                                    { num: "02", title: "Master Craftsmanship", desc: "Award-winning directors & visual artists." },
                                    { num: "03", title: "Lightning Delivery", desc: "Swift turnarounds without compromising art." },
                                    { num: "04", title: "Impact Driven", desc: "Content architected to engage and convert." },
                                ].map((feat, i) => (
                                    <div key={i} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        borderBottom: '1px solid #eaeaea',
                                        padding: '22px 0',
                                        transition: 'all 0.4s ease',
                                        cursor: 'pointer'
                                    }}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.paddingLeft = '15px';
                                            e.currentTarget.style.paddingRight = '15px';
                                            e.currentTarget.style.backgroundColor = '#fafafa';
                                            e.currentTarget.querySelector('i').style.transform = 'translateX(5px)';
                                            e.currentTarget.querySelector('i').style.color = '#e1a91e';
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.paddingLeft = '0';
                                            e.currentTarget.style.paddingRight = '0';
                                            e.currentTarget.style.backgroundColor = 'transparent';
                                            e.currentTarget.querySelector('i').style.transform = 'translateX(0)';
                                            e.currentTarget.querySelector('i').style.color = '#ccc';
                                        }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
                                            <div style={{
                                                color: '#bbb',
                                                fontSize: '12px',
                                                fontWeight: '600',
                                                fontFamily: 'monospace',
                                                letterSpacing: '1px'
                                            }}>
                                                {feat.num}
                                            </div>
                                            <h4 style={{ color: '#000', fontSize: '15px', fontWeight: '800', letterSpacing: '0px', margin: 0, textTransform: 'uppercase' }}>
                                                {feat.title}
                                            </h4>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center' }}>
                                            <i className="fa fa-long-arrow-right" style={{ color: '#ccc', fontSize: '16px', transition: 'all 0.3s ease' }}></i>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Side: Editorial Image Collage */}
                        <div className="col-lg-7 col-md-12">
                            <div style={{ position: 'relative', height: '600px', width: '100%', marginLeft: 'auto', maxWidth: '650px', marginTop: '30px' }}>

                                {/* Image 1: Main Large Image (Right aligned) */}
                                <div style={{
                                    position: 'absolute',
                                    right: '0',
                                    top: '0',
                                    height: '85%',
                                    width: '75%',
                                    zIndex: 1,
                                    boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
                                    overflow: 'hidden'
                                }}>
                                    <img src="/img/portfolio-img/04.jpg" alt="Cinematography" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s ease' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
                                </div>

                                {/* Image 2: Small Overlapping Image Bottom Left */}
                                <div style={{
                                    position: 'absolute',
                                    left: '0',
                                    bottom: '0',
                                    height: '45%',
                                    width: '45%',
                                    zIndex: 3,
                                    boxShadow: '0 25px 60px rgba(0,0,0,0.15)',
                                    backgroundColor: '#fff',
                                    padding: '12px', // White polaroid-like frame
                                }}>
                                    <div style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
                                        <img src="/img/portfolio-img/pfl.jpg" alt="Production Set" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s ease' }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
                                    </div>
                                </div>

                                {/* Vertical Action Text / Signature */}
                                <div style={{
                                    position: 'absolute',
                                    left: '40px',
                                    top: '15%',
                                    writingMode: 'vertical-rl',
                                    transform: 'rotate(180deg)',
                                    color: '#e1a91e',
                                    fontSize: '11px',
                                    fontWeight: '700',
                                    letterSpacing: '5px',
                                    textTransform: 'uppercase',
                                    zIndex: 2,
                                    fontFamily: 'monospace'
                                }}>
                                    Est. 2019 • Excellence
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ============================================================
                TESTIMONIALS
            ============================================================ */}
            <section className="section pt--100 pb--100" data-bg-img="/img/testimonial-img/bg.jpg" data-overlay="0.85">
                <div className="container">
                    <div className="section--title pb--60 text-center">
                        <p className="text-primary text-uppercase fw--600 fs--14 ls--2 mb--10">Testimonials</p>
                        <h2 className="h1 text-white" style={{ fontSize: '42px' }}>What Our Clients Say</h2>
                    </div>
                    <div className="testimonial--slider owl-carousel" data-owl-dots="true" data-owl-margin="30" data-owl-responsive='{"0":{"items":1},"768":{"items":2},"992":{"items":3}}'>
                        {testimonials.map((t, i) => (
                            <div key={i} className="testimonial--item">
                                <div style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', padding: '40px 30px', borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
                                    <div style={{ fontSize: '28px', color: '#e1a91e', marginBottom: '15px' }}><i className="fa fa-quote-left"></i></div>
                                    <p className="text-lighter fs--16" style={{ lineHeight: '1.9', marginBottom: '25px' }}>"{t.review}"</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                        <img src={t.avatar} alt={t.name} style={{ width: '55px', height: '55px', borderRadius: '50%', border: '3px solid #e1a91e', objectFit: 'cover' }} />
                                        <div>
                                            <h4 className="text-white h5 mb--0">{t.name}</h4>
                                            <p className="text-primary mb--0 fs--14">{t.role}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================================================
                PROCESS SECTION
            ============================================================ */}
            <section className="section pt--80 pb--80">
                <div className="container">
                    <div className="section--title pb--60 text-center">
                        <p className="text-primary text-uppercase fw--600 fs--14 ls--2 mb--10">Our Process</p>
                        <h2 className="h1" style={{ fontSize: '42px' }}>How We Work</h2>
                    </div>
                    <div className="row text-center">
                        {[
                            { num: "01", icon: "fa-comments", title: "Discovery Call", desc: "We understand your brand goals, vision, and target audience in a free consultation." },
                            { num: "02", icon: "fa-pencil-square-o", title: "Creative Planning", desc: "Our team creates a detailed shot plan, mood board, and production schedule." },
                            { num: "03", icon: "fa-video-camera", title: "Production Day", desc: "We shoot with precision and care using professional 4K equipment and lighting." },
                            { num: "04", icon: "fa-magic", title: "Post Production", desc: "Editing, color grading, and sound design delivered to your inbox on time." },
                        ].map((step, i) => (
                            <div key={i} className="col-md-3 col-sm-6 pb--40">
                                <div style={{ padding: '20px 15px' }}>
                                    <div style={{ position: 'relative', display: 'inline-block', marginBottom: '20px' }}>
                                        <span style={{ position: 'absolute', top: '-15px', right: '-15px', background: '#e1a91e', color: '#fff', width: '32px', height: '32px', borderRadius: '50%', fontSize: '12px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1 }}>{step.num}</span>
                                        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#f8f8f8', border: '2px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <i className={`fa ${step.icon} text-primary`} style={{ fontSize: '32px' }}></i>
                                        </div>
                                    </div>
                                    <h3 className="h5 text-uppercase mb--10" style={{ letterSpacing: '1px' }}>{step.title}</h3>
                                    <p style={{ color: '#777', lineHeight: '1.8', fontSize: '15px' }}>{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* <section className="section pt--120 pb--120 mb--100" data-bg-img="/img/call-to-action-img/bg.jpg" data-overlay="0.8">
                <div className="container">
                    <div className="cta--content text-white text-center">
                        <p className="text-primary text-uppercase fw--600 fs--14 ls--2 mb--10">Let's Create Together</p>
                        <h2 className="h1 text-white mb--20" style={{ fontSize: '48px' }}>Ready to Elevate Your Brand?</h2>
                        <p className="fs--18 text-lighter mb--40" style={{ maxWidth: '550px', margin: '0 auto 40px' }}>
                            Let's discuss your project and bring your vision to life with cinematic excellence.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap' }}>
                            <Link to="/booking" className="btn btn-default px--50 py--15">Book A Free Consult</Link>
                            <Link to="/contact" className="btn btn-default px--50 py--15" style={{ background: 'transparent', border: '2px solid #fff' }}>Contact Our Team</Link>
                        </div>
                    </div>
                </div>
            </section> */}
        </>

    );
};

export default Home;
