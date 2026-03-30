import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Contact = () => {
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
                alert("Failed to send message. Please try again later.");
            }
        } catch (error) {
            console.error(error);
            alert("An error occurred while sending the message. Please try again.");
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerText = 'Send Message';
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
                    }}>Connect With Us</h1>
                    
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
                        <span style={{ color: '#e1a91e' }}>Contact</span>
                    </div>
                </div>
            </section>

            {/* 2. CONTACT INFO — Editorial Strip */}
            <section style={{ padding: '120px 0', backgroundColor: '#fff' }}>
                <div style={s.container}>
                    <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                        <span style={s.sub}>Get In Touch</span>
                        <h2 style={{ fontSize: '42px', fontWeight: '950', letterSpacing: '-2px', color: '#111' }}>The Conversation <span style={{ color: '#e1a91e' }}>Begins Here.</span></h2>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '40px', flexWrap: 'wrap' }}>
                        {[
                            { icon: "fa-map-marker", label: "Studio Headquarters", val: "BhattaKufer, Shimla, HP" },
                            { icon: "fa-envelope-o", label: "Executive Correspondence", val: "info@kavyaproductions.com" },
                            { icon: "fa-volume-control-phone", label: "Direct Relations", val: "+91 93177-34219" }
                        ].map((item, i) => (
                            <div key={i} style={{ flex: '1 1 300px', textAlign: 'center', padding: '40px', backgroundColor: '#f9f9f9', border: '1px solid #f0f0f0' }}>
                                <div style={{ fontSize: '32px', color: '#e1a91e', marginBottom: '20px' }}>
                                    <i className={`fa ${item.icon}`}></i>
                                </div>
                                <h4 style={{ fontSize: '10px', fontWeight: '900', letterSpacing: '4px', textTransform: 'uppercase', color: '#111', marginBottom: '15px' }}>{item.label}</h4>
                                <p style={{ fontSize: '15px', color: '#888', fontWeight: '500' }}>{item.val}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. CONNECT FORM — Minimal Luxury */}
            <section style={{ padding: '0 0 120px', backgroundColor: '#fff' }}>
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
                            <span style={s.sub}>Production Brief</span>
                            <h2 style={{ fontSize: '32px', fontWeight: '950', letterSpacing: '-1px', color: '#111', marginBottom: '20px' }}>Send A Digital Message</h2>
                            <p style={{ maxWidth: '500px', margin: '0 auto', color: '#888', fontSize: '15px', lineHeight: '1.8' }}>Whether it's a new project or a collaboration, our team is ready to discuss your vision.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="row" style={{ display: 'flex', flexWrap: 'wrap', rowGap: '40px' }}>
                            <input type="hidden" name="_subject" value="New Submission from Kavya Productions Contact Form" />

                            <div className="col-md-6 col-sm-12">
                                <label style={{ fontSize: '10px', fontWeight: '900', letterSpacing: '4px', textTransform: 'uppercase', color: '#111', display: 'block', marginBottom: '15px' }}>Full Name</label>
                                <input type="text" name="name" placeholder="Enter Your Name" style={{ width: '100%', padding: '20px 0', border: 'none', borderBottom: '1px solid #ddd', fontSize: '15px', outline: 'none', color: '#333' }} required />
                            </div>
                            <div className="col-md-6 col-sm-12">
                                <label style={{ fontSize: '10px', fontWeight: '900', letterSpacing: '4px', textTransform: 'uppercase', color: '#111', display: 'block', marginBottom: '15px' }}>Email Address</label>
                                <input type="email" name="email" placeholder="Enter Your Email" style={{ width: '100%', padding: '20px 0', border: 'none', borderBottom: '1px solid #ddd', fontSize: '15px', outline: 'none', color: '#333' }} required />
                            </div>
                            <div className="col-md-12">
                                <label style={{ fontSize: '10px', fontWeight: '900', letterSpacing: '4px', textTransform: 'uppercase', color: '#111', display: 'block', marginBottom: '15px' }}>Subject</label>
                                <input type="text" name="_subject" placeholder="New Production Opportunity" style={{ width: '100%', padding: '20px 0', border: 'none', borderBottom: '1px solid #ddd', fontSize: '15px', outline: 'none', color: '#333' }} required />
                            </div>
                            <div className="col-md-12">
                                <label style={{ fontSize: '10px', fontWeight: '900', letterSpacing: '4px', textTransform: 'uppercase', color: '#111', display: 'block', marginBottom: '15px' }}>Your Message</label>
                                <textarea name="message" rows="4" placeholder="How can we help bring your vision to life?" style={{ width: '100%', padding: '20px 0', border: 'none', borderBottom: '1px solid #ddd', fontSize: '15px', outline: 'none', color: '#333', resize: 'none' }} required></textarea>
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
                                }}>Send Message</button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Contact;
