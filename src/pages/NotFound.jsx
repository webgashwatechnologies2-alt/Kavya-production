import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="f0f--section" data-bg-img="/img/404-img/bg.jpg">
            <div className="vc--parent">
                <div className="vc--child">
                    <div className="container">
                        <div className="f0f--content pt--100 pb--100 text-white text-center">
                            <div className="title ff--primary">
                                <h2 className="h2 text-primary">404</h2>
                            </div>
                            <div className="subtitle pt--40">
                                <h3 className="h3 fw--400 text-lighter">Opps, Page Not Found</h3>
                            </div>
                            <div className="desc fs--18 pt--30">
                                <p>The page you are looking for doesn't exit.</p>
                            </div>
                            <div className="action pt--20">
                                <Link to="/" className="btn btn-default">Go Back Home</Link>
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
        </div>
    );
};

export default NotFound;
