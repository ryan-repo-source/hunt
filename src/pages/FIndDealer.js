import React, { useEffect } from 'react'
import { Row, Col } from "antd";
import ContactForm from '../components/HelperComponents/ContactForm';
import AOS from 'aos';
import 'aos/dist/aos.css';

const FIndDealer = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: false,
        });
    }, []);
    return (
        <>
            <section className="inner_banner">
                <img src="images/dealer-banner.png" />
                <div className="banner_overlay">
                    <div className="container">
                        <h4 data-aos="fade-up">Find a Dealer</h4>
                    </div>
                </div>
            </section>
            <section className='dealer-form'>
                <div className='container'>
                    <Row justify={'space-between'}>
                        <Col md={10} span={24}>
                            <h2 data-aos="fade-right">Find <span>a Dealer</span></h2>
                            <p data-aos="fade-right">HuntVe maintains an exclusive (and growing) dealer network who are available to assist you.  Please complete the requested information below and click “Submit”.  A HuntVe representative will be back in contact soon.</p>
                        </Col>
                        <Col md={13} span={24}>
                            <div data-aos="fade-up">
                                <ContactForm />
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>
            <section className="learn_more_Strip">
                <div className="container">
                    <div className="learn_more_content">
                        <p><a href>Click Here</a> for a HuntVe Switchback Crew 360 Walk Around</p>
                    </div>
                </div>
            </section>
        </>
    )
}

export default FIndDealer
