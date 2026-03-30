import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const initPlugins = () => {
    if (!window.jQuery) return;
    const $ = window.jQuery;

    // --- Background Images ---
    $('[data-bg-img]').each(function () {
        const $el = $(this);
        const bg = $el.data('bg-img');
        if (bg) {
            $el.css('background-image', 'url("' + bg + '")').addClass('bg--img');
        }
    });

    // --- Overlay ---
    $('[data-overlay]').each(function () {
        const $el = $(this);
        const overlay = $el.data('overlay');
        if (overlay !== undefined) {
            const parts = String(overlay).split(' ');
            const opacity = parts[0];
            const color = parts[1] === 'white' ? '255,255,255' : '0,0,0';
            $el.css('--overlay-opacity', opacity).css('--overlay-color', color);
        }
    });

    // --- Owl Carousel ---
    const $owlCarousel = $('.owl-carousel');
    $owlCarousel.each(function () {
        const $t = $(this);
        // destroy existing before init to prevent double-init
        if ($t.hasClass('owl-loaded')) {
            try { $t.owlCarousel('destroy'); } catch (e) { /* ignore */ }
        }
        const isRTL = $('html').attr('dir') === 'rtl';
        $t.owlCarousel({
            rtl: isRTL,
            items: $t.data('owl-items') !== undefined ? $t.data('owl-items') : 1,
            margin: $t.data('owl-margin') !== undefined ? $t.data('owl-margin') : 0,
            loop: $t.data('owl-loop') !== undefined ? $t.data('owl-loop') : true,
            smartSpeed: 2500,
            autoplay: $t.data('owl-autoplay') !== undefined ? $t.data('owl-autoplay') : true,
            autoplayTimeout: $t.data('owl-speed') !== undefined ? $t.data('owl-speed') : 7000,
            center: $t.data('owl-center') !== undefined ? $t.data('owl-center') : false,
            pullDrag: false,
            nav: $t.data('owl-nav') !== undefined ? $t.data('owl-nav') : false,
            navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
            dots: $t.data('owl-dots') !== undefined ? $t.data('owl-dots') : false,
            responsive: $t.data('owl-responsive') !== undefined ? $t.data('owl-responsive') : {},
        });
    });

    // --- Preloader ---
    $('#preloader').fadeOut('slow');
};

const Layout = ({ children }) => {
    const { pathname } = useLocation();

    useEffect(() => {
        // Scroll to top on route change
        window.scrollTo(0, 0);

        // Wait for DOM to settle then re-init plugins
        const timer = setTimeout(() => {
            initPlugins();
        }, 100);

        return () => clearTimeout(timer);
    }, [pathname]);

    return (
        <div className="wrapper" style={{ margin: 0, padding: 0 }}>
            {/* REMOVED PRELOADER TO FIX WHITE GAP */}
            <Header />
            <main style={{ marginTop: 0, paddingTop: 0 }}>{children}</main>
            <Footer />
        </div>
    );
};

export default Layout;
