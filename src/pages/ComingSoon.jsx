import React from 'react';
import { useNavigate } from 'react-router-dom';

const ComingSoon = () => {
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn ? submitBtn.innerHTML : '';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i className="fa fa-spinner fa-spin"></i>Sending...';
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
                alert("Failed to subscribe. Please try again later.");
            }
        } catch (error) {
            console.error(error);
            alert("An error occurred. Please try again.");
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        }
    };

    return (
        <section className="coming-soon--section" data-bg-img="/img/coming-soon-img/bg.jpg">
            <div className="vc--parent">
                <div className="vc--child">
                    <div className="container">
                        <div className="cs--content pt--60 pb--60 mt--130 mb--130 text-white text-center" data-overlay="0.65">
                            <div className="logo">
                                <img src="/img/coming-soon-img/logo.png" alt="" />
                            </div>
                            <div className="caption pt--20 fw--500 text-primary text-uppercase">
                                <p>We are creative &amp; Digital Agency</p>
                            </div>
                            <div className="title ff--primary pt--40">
                                <h2 className="h1 text-white">Coming Soon</h2>
                            </div>
                            <div className="countdown" data-countdown="2018/12/31"></div>
                            <div className="desc pt--50">
                                <p>Our website is under construction, we are working very hard to give you the best experience possible.</p>
                            </div>
                            <div className="subscribe--form" data-form="validate">
                                <form onSubmit={handleSubmit} name="mc-embedded-subscribe-form">
                                    <input type="hidden" name="_subject" value="New Subscriber from Kavya Productions Coming Soon Page" />
                                    <div className="input-group">
                                        <input type="email" name="email" placeholder="E-mail address" className="form-control" autoComplete="off" required />
                                        <div className="input-group-btn">
                                            <button type="submit" className="btn"><i className="fa fa-send"></i>Notify Me</button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                            <div className="social pt--50">
                                <ul className="nav">
                                    <li><a href="#"><i className="fa fa-facebook"></i></a></li>
                                    <li><a href="#"><i className="fa fa-twitter"></i></a></li>
                                    <li><a href="#"><i className="fa fa-google-plus"></i></a></li>
                                    <li><a href="#"><i className="fa fa-linkedin"></i></a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ComingSoon;
