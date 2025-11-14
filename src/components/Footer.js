import React from 'react'
import { Row, Col } from "antd";
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <>
            <footer>
                <div className="container">
                    <Row>
                        <Col md={6} lg={6} span={24}>
                            <div className="footer_logo">
                                <Link to="/"><img src="/images/logo.png" /></Link>
                            </div>
                        </Col>
                        <Col md={6} lg={6} span={24}>
                            <div className="quick_links">
                                <h5>Quick Links</h5>
                                <ul>
                                    <li><Link to="/">Home</Link></li>
                                    <li><Link to="/about">About</Link></li>
                                    <li><Link to="/huntive-models">Models</Link></li>
                                    <li><Link to="/find-dealer">Where to buy</Link></li>
                                    <li><Link to="/">Warranty</Link></li>
                                    <li><Link to="/">Downloads</Link></li>
                                    <li><Link to="/contact"> Contact</Link></li>
                                </ul>
                            </div>
                        </Col>
                        <Col md={6} lg={6} span={24}>
                            <div className="contact_info_footer">
                                <h5>Contact Info</h5>
                                <ul>
                                    <li><span>Phone</span><Link to="/">888.554.5953</Link></li>
                                    <li><span>Email</span><Link to="/">info@huntve.com</Link></li>
                                </ul>
                            </div>
                        </Col>
                        <Col md={6} lg={6} span={24}>
                            <div className="social_footer">
                                <h5>Social Media</h5>
                                <ul>
                                    <li><Link to="/"><i className="fab fa-facebook-f" aria-hidden="true" /></Link></li>
                                    <li><Link to="/"><i className="fab fa-instagram" aria-hidden="true" /></Link></li>
                                    <li><Link to="/"><i className="fa-brands fa-instagram" /></Link></li>
                                </ul>
                            </div>
                        </Col>
                    </Row>
                </div>
            </footer>
            <div className="footer_bottom">
                <div className="container">
                    <Row>
                        <Col md={12} span={24}>
                            <div className="copy_right">
                                <p>© 2024 HuntVe 4x4. All Rights Reserved.</p>
                            </div>
                        </Col>
                        <Col md={12} span={24}>
                            <div className="copy_right text-end">
                                <p>Powered By Design Verse Studios</p>
                            </div>
                        </Col>
                    </Row>
                </div>
            </div>
        </>
    )
}

export default Footer