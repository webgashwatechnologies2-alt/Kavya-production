import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const { pathname } = useLocation();

  // FALLBACK GUARANTEED DETECTION (Polls every 250ms)
  useEffect(() => {
    const checkScroll = () => {
      // Method A: Standard numbers (reliable if window is scrolling)
      const y1 = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      // Method B: Physical position (reliable even if a sub-container is scrolling)
      // If the body is being pushed up, its top will go negative.
      const y2 = Math.abs(document.body.getBoundingClientRect().top);
      
      const isScrolled = y1 > 15 || y2 > 15;
      
      setScrolled(isScrolled);
      
      if (isScrolled) {
        document.body.classList.add('isScrolling');
      } else {
        document.body.classList.remove('isScrolling');
      }
    };

    // Use BOTH standard events and a deterministic poll
    window.addEventListener('scroll', checkScroll, { passive: true });
    document.addEventListener('scroll', checkScroll, { capture: true, passive: true });
    const interval = setInterval(checkScroll, 250);
    
    checkScroll(); // Immediate check
    
    return () => {
      window.removeEventListener('scroll', checkScroll);
      document.removeEventListener('scroll', checkScroll, { capture: true });
      clearInterval(interval);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setMobileServicesOpen(false);
    setServicesDropdown(false);
  }, [pathname]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services', hasDropdown: true },
    { to: '/gallery', label: 'Gallery' },
    { to: '/booking', label: 'Booking' },
    { to: '/contact', label: 'Contact' },
  ];

  const serviceList = [
    { title: "Podcast Shoot", slug: "podcast-shoot" },
    { title: "UGC Video Shoot", slug: "ugc-video-shoot" },
    { title: "Hotel/Resort Shoot", slug: "hotel-resort-shoot" },
    { title: "Corporate/Office Shoot", slug: "corporate-office-shoot" },
    { title: "Social Media Ads Shoot", slug: "social-media-ads-shoot" },
    { title: "Product Shoot", slug: "product-shoot" }
  ];

  return (
    <>
      <header
        className={`header--section ${scrolled ? 'scrolled-active' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 99999,
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          padding: scrolled ? '5px 0' : '60px 0', // Further increased top padding
          boxShadow: scrolled ? '0 5px 25px rgba(0,0,0,0.1)' : 'none',
          backgroundColor: scrolled ? '#ffffff' : 'transparent',
          borderBottom: scrolled ? '1px solid rgba(0,0,0,0.05)' : 'none'
        }}
      >
        <nav
          className="header--navbar navbar"
          style={{
            margin: 0,
            border: 'none',
            // background: 'transparent',
            transition: 'none' // Removed margin-top and padding-top transitions from nav
          }}
        >
          <div
            className="container"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingLeft: '15px',
              paddingRight: '15px'
            }}
          >

            {/* LOGO - Fixed position as requested */}
            <div className="header--logo">
              <Link to="/">
                <img
                  src="/img/kavya-p-logo.png"
                  alt="Kavya Production"
                  style={{
                    height: '50px', // Kept your manual change
                    transition: 'all 0.4s ease',
                    filter: scrolled ? 'brightness(0)' : 'brightness(0) invert(1)',
                    display: 'block',
                    marginLeft: '-5px'
                  }}
                />
              </Link>
            </div>

            {/* DESKTOP MENU - Increased Spacing between items */}
            <ul
              className="header--nav-links hidden-xs hidden-sm"
              style={{
                display: 'flex',
                alignItems: 'center',
                margin: 0,
                padding: 0,
                listStyle: 'none',
                gap: '15px'
              }}
            >
              {navLinks.map((link) => (
                <li 
                  key={link.to} 
                  style={{ listStyle: 'none', position: 'relative' }}
                  onMouseEnter={() => link.hasDropdown && setServicesDropdown(true)}
                  onMouseLeave={() => link.hasDropdown && setServicesDropdown(false)}
                >
                  <Link
                    to={link.to}
                    style={{
                      padding: '10px 22px',
                      fontSize: '12px', // Kept your manual change
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      letterSpacing: '4px',
                      textDecoration: 'none',
                      transition: 'all 0.4s ease',
                      color: scrolled ? '#111111' : '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    {link.label}
                    {link.hasDropdown && (
                      <i className={`fa fa-angle-down`} style={{ fontSize: '14px', transition: 'transform 0.3s', transform: servicesDropdown ? 'rotate(180deg)' : 'none' }}></i>
                    )}
                  </Link>

                    {/* DESKTOP DROPDOWN */}
                    {link.hasDropdown && (
                      <div
                        className="service-dropdown"
                        style={{
                          position: 'absolute',
                          top: '100%',
                          left: '0',
                          width: '260px',
                          boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
                          padding: '15px 0',
                          marginTop: '10px',
                          opacity: servicesDropdown ? 1 : 0,
                          visibility: servicesDropdown ? 'visible' : 'hidden',
                          transform: servicesDropdown ? 'translateY(0)' : 'translateY(15px)',
                          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                          borderRadius: '4px',
                        }}
                      >
                        {serviceList.map((service) => (
                          <Link
                            key={service.slug}
                            to={`/services/${service.slug}`}
                            className="dropdown-item-link"
                          >
                            {service.title}
                          </Link>
                        ))}
                      </div>
                    )}
                </li>
              ))}

              {/* BOOK BUTTON */}
              <li style={{ marginLeft: '25px' }}>
                <Link
                  to="/booking"
                  style={{
                    backgroundColor: '#deab3a',
                    color: '#000',
                    padding: '12px 28px',
                    fontSize: '11px',
                    fontWeight: '800',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    borderRadius: '3px',
                    textDecoration: 'none',
                    border: '2px solid #deab3a'
                  }}
                >
                  Book Now
                </Link>
              </li>
            </ul>

            {/* MOBILE MENU BUTTON */}
            <button
              className="hidden-md hidden-lg"
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                background: scrolled ? 'rgba(0,0,0,0.05)' : 'rgba(0,0,0,0.2)', // Always slightly visible background for contrast
                border: scrolled ? '1px solid rgba(0,0,0,0.1)' : '1px solid rgba(255,255,255,0.2)',
                borderRadius: '6px',
                padding: '12px 14px', // Sightly larger touch target
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '6px',
                position: 'relative',
                zIndex: 999999, // Guaranteed to float above the white bar
              }}
            >
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  style={{
                    display: 'block',
                    width: '26px',
                    height: '3px', // Thicker lines
                    minHeight: '3px', // Prevent collapsing
                    borderRadius: '2px',
                    backgroundColor: menuOpen ? '#e1a91e' : (scrolled ? '#111' : '#fff'),
                    transition: 'all 0.3s ease'
                  }}
                />
              ))}
            </button>

          </div>
        </nav>
      </header>

      {/* MOBILE OVERLAY */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 99997
          }}
        />
      )}

      {/* MOBILE MENU SLEEVE */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: menuOpen ? '0' : '-100%',
          width: '280px',
          height: '100vh',
          backgroundColor: '#111',
          zIndex: 99998,
          transition: '0.4s',
          paddingTop: '60px', // Adjusted for mobile button space
          overflowY: 'auto'
        }}
      >
        {navLinks.map((link) => (
          <div key={link.to}>
            <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <Link
                to={link.to}
                onClick={() => !link.hasDropdown && setMenuOpen(false)}
                style={{
                  flex: 1,
                  display: 'block',
                  padding: '15px 25px',
                  color: '#fff',
                  textDecoration: 'none',
                  fontSize: '13px',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '2px'
                }}
              >
                {link.label}
              </Link>
              {link.hasDropdown && (
                <button
                  onClick={(e) => { e.preventDefault(); setMobileServicesOpen(!mobileServicesOpen); }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#fff',
                    padding: '15px 25px',
                    cursor: 'pointer'
                  }}
                >
                  <i className={`fa ${mobileServicesOpen ? 'fa-minus' : 'fa-plus'}`} style={{ color: '#e1a91e' }}></i>
                </button>
              )}
            </div>

            {/* MOBILE SUBMENU */}
            {link.hasDropdown && mobileServicesOpen && (
              <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', padding: '5px 0' }}>
                {serviceList.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      display: 'block',
                      padding: '12px 40px',
                      color: 'rgba(255,255,255,0.6)',
                      textDecoration: 'none',
                      fontSize: '11px',
                      fontWeight: '600',
                      textTransform: 'uppercase',
                      letterSpacing: '1px'
                    }}
                  >
                    {service.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
        
        <Link
          to="/booking"
          onClick={() => setMenuOpen(false)}
          style={{
            display: 'block',
            margin: '25px 20px',
            background: '#deab3a',
            color: '#000',
            padding: '15px',
            textAlign: 'center',
            textDecoration: 'none',
            fontSize: '12px',
            fontWeight: '800',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            borderRadius: '4px'
          }}
        >
          Book Now
        </Link>
      </div>
    </>
  );
};

export default Header;