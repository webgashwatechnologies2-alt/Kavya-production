import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const ServiceDetail = () => {
    const { slug } = useParams();

    const servicesData = {
        'podcast-shoot': {
            title: "Podcast Shoot",
            subtitle: "Crystal Clear Audio & Cinematic Visuals",
            desc: "Elevate your voice with our professional multi-cam podcast setup. We provide a comfortable, acoustic-treated environment equipped with studio-grade microphones and high-definition cameras to ensure your message is heard and seen with absolute clarity.",
            longDesc: "Our podcast production service is designed for creators who value quality and professional aesthetics. Whether you're starting a new series or looking to upgrade your current production, we offer a turnkey solution that handles everything from audio engineering to multi-angle video switching.",
            features: [
                "4K Multi-Camera Setup",
                "Professional Audio Engineering",
                "Acoustically Treated Studio",
                "Custom Lighting Design",
                "Live Switching & Recording",
                "Post-Production & Editing"
            ],
            process: [
                { title: "Planning", desc: "We discuss your theme, guest list, and visual style." },
                { title: "Setup", desc: "Our technicians prepare the studio, mics, and cameras." },
                { title: "The Shoot", desc: "You focus on the conversation; we handle the technicals." },
                { title: "Delivery", desc: "Receive polished audio and video files ready for upload." }
            ],
            heroImg: "/img/portfolio-img/podcastshhot.jpg",
            overviewImg: "/img/portfolio-img/01.jpg",
            icon: "fa-microphone"
        },
        'ugc-video-shoot': {
            title: "UGC Video Shoot",
            subtitle: "Authentic Content That Converts",
            desc: "Connect with your audience naturally through high-energy User Generated Content. We create relatable, authentic videos designed specifically for platforms like TikTok, Reels, and Shorts to boost your brand's engagement and trust.",
            longDesc: "In today's digital landscape, authenticity is key. Our UGC shoots focus on capturing real moments and genuine reactions that resonate with viewers. We combine strategic storytelling with professional production to ensure your brand feels approachable yet premium.",
            features: [
                "Vertical Format Optimization",
                "Trend-Driven Storyboarding",
                "Authentic Performance Coaching",
                "Quick Turnaround Times",
                "Mobile-First Editing Style",
                "Engagement-Optimized Hooks"
            ],
            process: [
                { title: "Strategy", desc: "Identifying trends and hooks that fit your brand." },
                { title: "Creation", desc: "Filming high-energy content that feels organic." },
                { title: "Editing", desc: "Adding captions, transitions, and trending music." },
                { title: "Optimization", desc: "Final files optimized for TikTok, Reels, and YouTube Shorts." }
            ],
            heroImg: "/img/portfolio-img/ugcshoot.jpg",
            overviewImg: "/img/portfolio-img/02.jpg",
            icon: "fa-video-camera"
        },
        'hotel-resort-shoot': {
            title: "Hotel/Resort Shoot",
            subtitle: "Showcase Luxury & Experience",
            desc: "Capture the essence of hospitality with our premium cinematography. We highlight the architecture, amenities, and unique experiences of your stay, resort, or property to attract guests looking for their next getaway.",
            longDesc: "Luxury hospitality demands a visual standard that reflects the quality of the stay. Our team specializes in capturing the subtle details and grand scale of resorts and hotels, creating a visual narrative that invites potential guests into your world.",
            features: [
                "Drone Aerial Cinematography",
                "Interior & Exterior Expertise",
                "Lifestyle Lifestyle Integration",
                "Twilight & Golden Hour Shoots",
                "High-Dynamic Range (HDR) Video",
                "Virtual Tour Integration"
            ],
            process: [
                { title: "Recce", desc: "Scouting the property for the best angles and light." },
                { title: "Capture", desc: "Filming interiors, exteriors, and guest experiences." },
                { title: "Cinematic Grade", desc: "Professional color grading for a luxury look." },
                { title: "Marketing Pack", desc: "Delivering a variety of cuts for web and social." }
            ],
            heroImg: "/img/portfolio-img/hotelshoot.jpeg",
            overviewImg: "/img/portfolio-img/03.jpg",
            icon: "fa-building"
        },
        'corporate-office-shoot': {
            title: "Corporate/Office Shoot",
            subtitle: "Professional Ethics & Culture",
            desc: "Showcase your work culture and professional premises with high-quality corporate videos. We help brands tell their story through employee testimonials, office tours, and executive profiles.",
            longDesc: "A company's culture is its greatest asset. We help you visualize that culture through professional video production that speaks to both potential clients and future employees. Our corporate shoots are efficient, polished, and perfectly aligned with your brand voice.",
            features: [
                "Executive Interviews",
                "Office Walkthroughs",
                "Event Coverage",
                "Brand Storytelling",
                "Employee Spotlights",
                "Professional B-Roll"
            ],
            process: [
                { title: "Briefing", desc: "Understanding your corporate message and goal." },
                { title: "On-Site Shoot", desc: "Filming with minimal disruption to your operations." },
                { title: "Story Crafting", desc: "Editing interviews and footage into a cohesive story." },
                { title: "Final Review", desc: "Collaborating on revisions for the perfect result." }
            ],
            heroImg: "/img/portfolio-img/officeshoot.jpg",
            overviewImg: "/img/portfolio-img/04.jpg",
            icon: "fa-briefcase"
        },
        'social-media-ads-shoot': {
            title: "Social Media Ads Shoot",
            subtitle: "Scroll-Stopping Visuals",
            desc: "Result-driven video advertisements designed to stop the scroll and convert. We create punchy, high-impact commercials tailored for Instagram, Facebook, and LinkedIn advertising.",
            longDesc: "Social media advertising moves fast. You have seconds to capture attention. Our ad shoots focus on high-impact visuals and clear calls to action, ensuring your advertising budget translates into real business results.",
            features: [
                "High-Impact Motion Graphics",
                "Direct-Response Creative",
                "A/B Testing Variations",
                "Multi-Platform Optimization",
                "Clear CTA Integration",
                "Fast-Paced Editing"
            ],
            process: [
                { title: "Targeting", desc: "Defining the audience and platform requirements." },
                { title: "Production", desc: "Filming multiple hooks and variations." },
                { title: "Effect Work", desc: "Adding graphics and text overlays for conversion." },
                { title: "Delivery", desc: "Ready-to-run ad sets for all platforms." }
            ],
            heroImg: "/img/portfolio-img/brandshoot.jpg",
            overviewImg: "/img/portfolio-img/05.jpg",
            icon: "fa-bullhorn"
        },
        'product-shoot': {
            title: "Product Shoot",
            subtitle: "Sleek & High-Detail Visuals",
            desc: "Highlight every feature of your product with sleek, high-detail videography and photography. Perfect for e-commerce, marketing campaigns, and social media showcases.",
            longDesc: "Great products deserve great visuals. We use macro lenses, specialized lighting, and controlled environments to bring out the textures, colors, and functionality of your products, making them irresistible to your customers.",
            features: [
                "Macro Detail Photography",
                "360 Degree Product Video",
                "Controlled Lighting Studio",
                "Commercial Stylists",
                "Deep Etching & Retouching",
                "Lifestyle Integration"
            ],
            process: [
                { title: "Curation", desc: "Selecting the best angles and lighting for the product." },
                { title: "The Session", desc: "High-resolution capture in our specialized studio." },
                { title: "Refinement", desc: "Advanced retouching and color correction." },
                { title: "Asset Pack", desc: "Delivering a full suite of images and videos." }
            ],
            heroImg: "/img/portfolio-img/productshoot.jpg",
            overviewImg: "/img/portfolio-img/06.jpg",
            icon: "fa-shopping-bag"
        }
    };

    const service = servicesData[slug];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (!service) {
        return (
            <div style={{ padding: '150px 0', textAlign: 'center' }}>
                <h2>Service Not Found</h2>
                <Link to="/services">Back to Services</Link>
            </div>
        );
    }

    return (
        <main style={{ fontFamily: '"DM Sans", sans-serif', backgroundColor: '#fff' }}>
            {/* 1. HERO SECTION */}
            <section style={{
                height: '70vh',
                minHeight: '500px',
                backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("${service.heroImg}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                color: '#fff',
                position: 'relative'
            }}>
                <style>
                    {`@import url('https://fonts.googleapis.com/css2?family=Lobster&family=DM+Sans:wght@400;500;700;900&display=swap');`}
                </style>
                <div className="container">
                    <span style={{ 
                        display: 'block', 
                        textTransform: 'uppercase', 
                        fontWeight: '900', 
                        marginBottom: '20px', 
                        color: '#e1a91e', 
                        fontSize: '12px', 
                        letterSpacing: '8px',
                        animation: 'fadeInUp 0.8s ease'
                    }}>Professional Service</span>
                    <h1 style={{
                        fontFamily: '"Lobster", cursive',
                        fontSize: 'clamp(40px, 8vw, 84px)',
                        color: '#fff',
                        textTransform: 'none',
                        marginBottom: '20px',
                        textShadow: '2px 2px 20px rgba(0,0,0,0.5)',
                        animation: 'fadeInUp 1s ease'
                    }}>{service.title}</h1>
                    <p style={{
                        fontSize: '18px',
                        fontWeight: '500',
                        letterSpacing: '2px',
                        opacity: 0.9,
                        marginBottom: '40px',
                        animation: 'fadeInUp 1.2s ease'
                    }}>{service.subtitle}</p>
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
                        <span style={{ opacity: 0.5 }}>/</span>
                        <Link to="/services" style={{ color: '#fff', textDecoration: 'none' }}>Services</Link>
                        <span style={{ opacity: 0.5 }}>/</span>
                        <span style={{ color: '#e1a91e' }}>{service.title}</span>
                    </div>
                </div>
            </section>

            {/* 2. OVERVIEW SECTION */}
            <section style={{ padding: '120px 0' }}>
                <div className="container">
                    <div className="row items-center">
                        <div className="col-md-6" style={{ marginBottom: '50px' }}>
                            <div style={{ position: 'relative', display: 'block' }}>
                                <img 
                                    src={service.overviewImg} 
                                    alt={service.title}
                                    style={{ 
                                        width: '100%', 
                                        maxWidth: '500px',
                                        height: '600px', 
                                        objectFit: 'cover',
                                        boxShadow: '30px 30px 0 #f9f9f9',
                                        borderRadius: '4px',
                                        display: 'block'
                                    }} 
                                />
                                <div style={{ 
                                    position: 'absolute', 
                                    bottom: '-20px', 
                                    right: '25px', 
                                    backgroundColor: '#e1a91e', 
                                    width: '100px', 
                                    height: '100px', 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    justifyContent: 'center',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                                }}>
                                    <i className={`fa ${service.icon}`} style={{ fontSize: '32px', color: '#000' }}></i>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <span style={{ display: 'block', textTransform: 'uppercase', fontWeight: '950', marginBottom: '20px', color: '#e1a91e', fontSize: '11px', letterSpacing: '6px' }}>Overview</span>
                            <h2 style={{ fontSize: '42px', fontWeight: '950', letterSpacing: '-2px', color: '#111', marginBottom: '30px', lineHeight: '1.2' }}>Discover Excellence In <span style={{ color: '#e1a91e' }}>Visual Storytelling</span></h2>
                            <p style={{ fontSize: '18px', color: '#111', fontWeight: '600', marginBottom: '25px', lineHeight: '1.6' }}>{service.desc}</p>
                            <p style={{ fontSize: '16px', color: '#777', lineHeight: '1.8', marginBottom: '40px' }}>{service.longDesc}</p>
                            
                            <div className="row">
                                {service.features.map((feature, i) => (
                                    <div key={i} className="col-sm-6" style={{ marginBottom: '15px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <i className="fa fa-circle" style={{ fontSize: '6px', color: '#e1a91e' }}></i>
                                            <span style={{ fontSize: '14px', fontWeight: '700', color: '#444' }}>{feature}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. PROCESS SECTION */}
            <section style={{ padding: '100px 0', backgroundColor: '#111', color: '#fff' }}>
                <div className="container">
                    <div className="text-center" style={{ marginBottom: '80px' }}>
                        <span style={{ display: 'block', textTransform: 'uppercase', fontWeight: '900', marginBottom: '20px', color: '#e1a91e', fontSize: '11px', letterSpacing: '8px' }}>Our Workflow</span>
                        <h2 style={{ fontSize: '42px', fontWeight: '950', letterSpacing: '-1px', color: '#fff' }}>How We Bring <span style={{ color: '#e1a91e' }}>Magic</span> To Life</h2>
                    </div>

                    <div className="row">
                        {service.process.map((step, i) => (
                            <div key={i} className="col-md-3 col-sm-6" style={{ marginBottom: '40px' }}>
                                <div style={{ 
                                    padding: '40px 30px', 
                                    backgroundColor: 'rgba(255,255,255,0.03)', 
                                    border: '1px solid rgba(255,255,255,0.05)',
                                    height: '100%',
                                    position: 'relative',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'rgba(225,169,30,0.1)'; e.currentTarget.style.borderColor = '#e1a91e'; }}
                                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; }}
                                >
                                    <span style={{ position: 'absolute', top: '20px', right: '30px', fontSize: '40px', fontWeight: '950', color: 'rgba(255,255,255,0.05)' }}>0{i+1}</span>
                                    <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#e1a91e', marginBottom: '15px', textTransform: 'uppercase', letterSpacing: '2px' }}>{step.title}</h3>
                                    <p style={{ fontSize: '14px', color: '#aaa', lineHeight: '1.6', margin: 0 }}>{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. GALLERY / PLACEHOLDER PORTFOLIO */}
            <section style={{ padding: '120px 0', backgroundColor: '#fafafa' }}>
                <div className="container">
                    <div className="text-center" style={{ marginBottom: '60px' }}>
                        <h2 style={{ fontSize: '36px', fontWeight: '950', color: '#111', letterSpacing: '-1px' }}>Recent <span style={{ color: '#e1a91e' }}>Projects</span></h2>
                        <p style={{ color: '#777', fontSize: '16px' }}>Take a look at some of our finest work in this category.</p>
                    </div>

                    <div className="row">
                        {[
                            '/img/portfolio-img/01.jpg',
                            '/img/portfolio-img/02.jpg',
                            '/img/portfolio-img/03.jpg',
                            '/img/portfolio-img/04.jpg',
                            '/img/portfolio-img/05.jpg',
                            '/img/portfolio-img/06.jpg'
                        ].map((imgUrl, i) => (
                            <div key={i} className="col-md-4 col-sm-6" style={{ marginBottom: '30px' }}>
                                <div style={{ 
                                    width: '100%', 
                                    height: '400px', 
                                    backgroundImage: `url("${imgUrl}")`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    borderRadius: '4px',
                                    filter: 'grayscale(1)',
                                    transition: 'all 0.5s ease',
                                    cursor: 'pointer'
                                }}
                                onMouseOver={(e) => { e.currentTarget.style.filter = 'grayscale(0)'; e.currentTarget.style.transform = 'scale(1.02)'; }}
                                onMouseOut={(e) => { e.target.style.filter = 'grayscale(1)'; e.target.style.transform = 'scale(1)'; }}
                                ></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 5. CALL TO ACTION */}
            <section style={{ 
                padding: '100px 0', 
                backgroundColor: '#e1a91e', 
                color: '#ffffff',
                backgroundImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")'
            }}>
                <div className="container text-center">
                    <h2 style={{ fontSize: '48px', fontWeight: '950',  marginBottom: '20px', letterSpacing: '-2px' }}>Interested In This Service?</h2>
                    <p style={{ fontSize: '18px', fontWeight: '500', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>Let's talk about your project and see how we can help you achieve your goals with premium production.</p>
                    <Link to="/booking" style={{
                       backgroundColor: '#000',
                       color: '#fff',
                       padding: '20px 50px',
                       fontSize: '14px',
                       fontWeight: '900',
                       textTransform: 'uppercase',
                       letterSpacing: '3px',
                       textDecoration: 'none',
                       display: 'inline-block',
                       transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => { e.target.style.transform = 'translateY(-5px)'; e.target.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)'; }}
                    onMouseOut={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}
                    >BOOK A CALL NOW</Link>
                </div>
            </section>

            {/* Global Animations Style */}
            <style>
                {`
                    @keyframes fadeInUp {
                        from { opacity: 0; transform: translateY(30px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                `}
            </style>
        </main>
    );
};

export default ServiceDetail;
