import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <>
            {/* Professional Edge-to-Edge Portfolio Strip */}
            <section className="footer--portfolio-strip" style={{ position: 'relative', overflow: 'hidden' }}>
                <div style={{ display: 'flex', width: '100%', margin: 0, padding: 0 }}>
                    {[
                        "01.jpg", "02.jpg", "03.jpg", "04.jpg",
                        "05.jpg", "brandshoot.jpg", "hotelshoot.jpeg", "productshoot.jpg"
                    ].map((img, i) => (
                        <div key={i} style={{ width: '12.5%', aspectRatio: '1/1', position: 'relative', overflow: 'hidden' }}>
                            <img src={`/img/portfolio-img/${img}`} alt="Feed" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(222,171,58,0.8)', opacity: 0, transition: 'opacity 0.3s', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            onMouseEnter={e => e.currentTarget.style.opacity = 1}
                            onMouseLeave={e => e.currentTarget.style.opacity = 0}
                            >
                                <i className="fa fa-instagram text-white" style={{ fontSize: '20px' }}></i>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <footer className="footer--section pt--100 pb--80 text-center bg-dark">
                <div className="container">
                    <div className="footer--logo mb--40">
                        <Link to="/">
                            <img src="/img/kavya-p-logo.png" alt="Kavya Production" style={{ width: '150px' }} />
                        </Link>
                    </div>

                    <div className="footer--links mb--50">
                        <ul className="nav fw--800 text-uppercase" style={{ display: 'inline-flex', justifyContent: 'center', listStyle: 'none', padding: 0, gap: '40px', letterSpacing: '4px', fontSize: '11px', color: '#fff' }}>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About</Link></li>
                            <li><Link to="/services">Services</Link></li>
                            <li><Link to="/gallery">Gallery</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer--social mb--50">
                        <p className="text-primary text-uppercase fw--900 mb--20" style={{ fontSize: '11px', letterSpacing: '8px' }}>Follow Our Journey</p>
                        <ul className="nav" style={{ display: 'flex', justifyContent: 'center', listStyle: 'none', padding: 0, gap: '30px' }}>
                            <li><a href="#" className="btn-link"><i className="fa fa-facebook" style={{ fontSize: '18px' }}></i></a></li>
                            <li><a href="https://www.instagram.com/kavyaproductions/?hl=en" target="_blank" rel="noopener noreferrer" className="btn-link"><i className="fa fa-instagram" style={{ fontSize: '18px' }}></i></a></li>
                            <li><a href="#" className="btn-link"><i className="fa fa-youtube-play" style={{ fontSize: '18px' }}></i></a></li>
                            <li><a href="#" className="btn-link"><i className="fa fa-linkedin" style={{ fontSize: '18px' }}></i></a></li>
                        </ul>
                    </div>

                    <div className="footer--copyright pt--40" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                        <p className="text-lighter fw--500" style={{ fontSize: '12px', letterSpacing: '1px', opacity: 0.5 }}>
                            Copyright &copy; 2026 <span className="text-primary fw--700">Kavya Production</span>. All Rights Reserved. Crafted with Vision and Technical Precision.
                        </p>
                    </div>
                </div>
            </footer>

            <div id="backToTop">
                <a href="#" className="btn btn-default" style={{ borderRadius: '0', width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><i className="fa fa-angle-double-up"></i></a>
            </div>
        </>
    );
};

export default Footer;
