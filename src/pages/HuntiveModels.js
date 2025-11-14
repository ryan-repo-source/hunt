import React, { useEffect } from 'react'
import { Row, Col } from "antd";
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const HuntiveModels = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: false,
        });
    }, []);
    return (
        <>
            <section className="inner_banner">
                <img src="images/model-banner.png" />
                <div className="banner_overlay">
                    <div className="container">
                        <h4 data-aos="fade-up">HUNTVE <span>MODELS</span></h4>
                    </div>
                </div>
            </section>
            <section className="models_section">
                <div className="container">
                    <Row gutter={[{ xs: 20, sm: 20, md: 20, lg: 16 }, { xs: 20, sm: 20, md: 20, lg: 16 }]}>
                        <Col lg={8} md={12} span={24} className="col-lg-4 col-md-6">
                            <div className="model_box" data-aos="fade-up">
                                <div className="model_image">
                                    <img src="images/model1.png" />
                                </div>
                                <div className='model-cont'>
                                    <h4>Game Changer Crew Electric 4x4</h4>
                                    <Link to="/game-changer" className='theme-btn'>Reach Out to Us</Link>
                                </div>
                            </div>
                        </Col>
                        <Col lg={8} md={12} span={24} className="col-lg-4 col-md-6">
                            <div className="model_box" data-aos="fade-up">
                                <div className="model_image">
                                    <img src="images/model2.png" />
                                </div>
                                <div className='model-cont'>
                                    <h4>Terlingua All-Electric 4x4</h4>
                                    <Link to="/game-changer" className='theme-btn'>Reach Out to Us</Link>
                                </div>
                            </div>
                        </Col>
                        <Col lg={8} md={12} span={24} className="col-lg-4 col-md-6">
                            <div className="model_box" data-aos="fade-up">
                                <div className="model_image">
                                    <img src="images/model3.png" />
                                </div>
                                <div className='model-cont'>
                                    <h4>Onrange All-Electric 4x2</h4>
                                    <Link to="/game-changer" className='theme-btn'>Reach Out to Us</Link>
                                </div>
                            </div>
                        </Col>
                        <Col lg={8} md={12} span={24} className="col-lg-4 col-md-6">
                            <div className="model_box" data-aos="fade-up">
                                <div className="model_image">
                                    <img src="images/model4.png" />
                                </div>
                                <div className='model-cont'>
                                    <h4>Game Changer Crew Electric 4x4</h4>
                                    <Link to="/game-changer" className='theme-btn'>Reach Out to Us</Link>
                                </div>
                            </div>
                        </Col>
                        <Col lg={8} md={12} span={24} className="col-lg-4 col-md-6">
                            <div className="model_box" data-aos="fade-up">
                                <div className="model_image">
                                    <img src="images/model5.png" />
                                </div>
                                <div className='model-cont'>
                                    <h4>Terlingua Crew Electric 4x4</h4>
                                    <Link to="/game-changer" className='theme-btn'>Reach Out to Us</Link>
                                </div>
                            </div>
                        </Col>
                        <Col lg={8} md={12} span={24} className="col-lg-4 col-md-6">
                            <div className="model_box" data-aos="fade-up">
                                <div className="model_image">
                                    <img src="images/model6.png" />
                                </div>
                                <div className='model-cont'>
                                    <h4>Switchback Crew Hybrid 4x4</h4>
                                    <Link to="/game-changer" className='theme-btn'>Reach Out to Us</Link>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>
            <section className="learn_more_Strip">
                <div className="container">
                    <div className="learn_more_content" data-aos="zoom-in">
                        <p><a href>Click Here</a> for a HuntVe Switchback Crew 360 Walk Around</p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default HuntiveModels
