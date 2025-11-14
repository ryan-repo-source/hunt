import React, { useEffect } from 'react'
import { Row, Col } from "antd";
import AOS from 'aos';
import 'aos/dist/aos.css';

const About = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: false,
        });
    }, []);
    return (
        <>
            <section className="inner_banner">
                <img src="images/about-inner.png" />
                <div className="banner_overlay">
                    <div className="container">
                        <h6 data-aos="fade-right">ABOUT US</h6>
                        <h2 data-aos="fade-right">RIDE THE OFF ROAD</h2>
                        <h3 data-aos="fade-right">WITH CONFIDENCE</h3>
                    </div>
                </div>
            </section>
            <section className="about_us">
                <div className="container">
                    <Row>
                        <Col lg={12} span={24}>
                            <div className="about_us_image">
                                <img src="images/about2.png" className="about1" data-aos="zoom-in" />
                                <img src="images/about1.png" className="about2" data-aos="zoom-in" />
                            </div>
                        </Col>
                        <Col lg={12} span={24}>
                            <div className="about_content">
                                <h2 data-aos="fade-left">About <span>Us</span></h2>
                                <p data-aos="fade-left">The concept of the HuntVe was born in 2006 from the need for a quality manufactured electric 4x4 off road UTV. Started in Fort Worth Texas, our experienced electric vehicle team combined management and engineering expertise to introduce the HuntVe line of vehicles.</p>
                                <p data-aos="fade-left">Today we believe that innovation and a focus on quality will sustain our place in the market place.Product value for customer sets HuntVe apart from competitors and is more important to us than volume sales. American made HuntVes will always lead in customer service, technology innovation, and prove the grass is always greener on our side of the fence.</p>
                                <div style={{marginTop: 20, marginBottom: 30}} data-aos="zoom-in">
                                    <a href="javascript:void(0)"><img src="images/matrex.png" /></a>
                                </div>
                                <a href className="theme-btn" data-aos="fade-left">Reach out to us</a>
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>
            <section className="learn_more_Strip">
                <div className="container">
                    <div className="learn_more_content" data-aos="fade-up">
                        <p><a href>Click Here</a> to learn more about the HuntVe All-Electric 4x4 on our FAQ’s page</p>
                    </div>
                </div>
            </section>
            <section className="why_section">
                <div className="container">
                    <Row justify={'center'}>
                        <Col lg={20} span={24}>
                            <div className="why_sec_content text-center" data-aos="fade-up">
                                <h2>WHY&nbsp;<span>HUNTVE?</span></h2>
                                <p>The HuntVe line of 4x4 electric and hybrid electric off-road UTVs is renowned for its exceptional quality and consistent performance. Built with top-tier materials and components, HuntVe vehicles are designed for durability. Unlike other manufacturers who opt for a single motor and a noisy shaft drive system to cut costs, HuntVe employs dual direct drive motors. This setup not only ensures a quiet and smooth power delivery but also prevents the overloading of any single motor. A useful tip: think twice before opting for an electric 4x4 UTV with only one motor.</p>
                                <p>HuntVe's 72-volt electric system stands out in its class with superior electronic amp controller power, advanced sound suppression, and robust battery amp hour capacity, along with an impressive array of standard features. In contrast to competitors who may obscure their products' origins, HuntVe takes pride in handcrafting each vehicle in Fort Worth, Texas from scratch.</p>
                                <p>HuntVe's exclusive focus on electric and hybrid electric UTVs means no distractions from the broader gas and diesel power markets. Free from the pressures of quarterly earnings reports typical of larger public companies, HuntVe dedicates itself entirely to delivering unparalleled product quality and reliability. Explore the wilderness with the eco-friendly and serene power of HuntVe.</p>
                                <p>Charge into the outdoors!</p>
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>
            <section className="off-road-sec" style={{ backgroundImage: 'url(../images/offroad.png)' }} data-aos="fade-up">
                <div className="container">
                    <div className="off-road-heading text-center">
                        <h2>RIDE THE OFF ROAD <span>WITH CONFIDENCE</span></h2>
                    </div>
                </div>
            </section>
            <section className="why_section" data-aos="zoom-in">
                <div className="container">
                    <Row justify={'center'}>
                        <Col lg={20} span={24}>
                            <div className="why_sec_content text-center">
                                <h2>WHY&nbsp;<span>ELECTRIC?</span></h2>
                                <p>Electric vehicles have been unique for over 100 years. Thomas Edison predicted that the electric horseless carriage would replace the horse and buggy. Of course this was before Henry Ford came along and long before he could have imagined the interstate highway systems in the US propelled by President Eisenhower. Consider that in 1895 the first auto race in America was won by an electric vehicle, in 1895 the first US car dealer sold only electric vehicles, in 1900 electric cars outnumbered gas-powered cars nearly two to one and in 1908 Henry Ford buys wife, Clara, an electric vehicle.</p>
                                <p>Today electric powered UTVs (utility terrain vehicle) offer the user a unique off road experience. Unlike gas and diesel powered vehicles, there is no sound or smell. For the outdoorsman, hunter or anyone who appreciates the serenity the outdoors can offer, there is nothing like it.</p>
                                <p>The two most common questions about electric UTVs are about power and range. To the first point, the power generated by direct drive motors is outstanding. Think about a small hand held drill and the power the small motor has to turn the bit. Or the electric power of subways and airport trams – the torque will push you to the ground if you are not holding the rail. It is a smooth power and very efficient.</p>
                            </div>
                        </Col>
                    </Row>
                </div>
            </section >
            <section className="find_a_Dealer_Sec hybrid_sec" style={{ backgroundImage: 'url(../images/hybrid.png)' }}>
                <div className="container">
                    <Row justify={'center'}>
                        <Col lg={20} span={24}>
                            <div className="find_dealer_content theme-heading text-center" data-aos="zoom-in">
                                <h2>WHY <span>HYBRID-ELECTRIC?</span></h2>
                                <p>Range is a something to pay attention to. Battery technology does not allow for endless driving and there are limits. The HuntVe Game Changer for instance, can traverse pastures, hills and creeks for 25 miles before needing a recharge. (As a note, this range estimate is based upon all off road driving, moderate hills, a few creeks and temperatures above 40 degrees. Temperatures below freezing will affect the range moderately.) But even knowing this, there might be a bit of range anxiety for the less experience user that is not familiar with electric. Thus, the hybrid electric HuntVe Switchback. This allows for 15 miles of off road driving and another 80+ miles with gasoline generator assisted driving.</p>
                                <p>The format for our hybrid electric is simple. We have years of proven electric capability – just more range for some would be nice. So we imbed a specially engineered generator to feed the batteries electricity to drive and with the capability to rapid charge when not in motion. Thus, the ability to travel 80+ miles at a time.</p>
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>
            <section className="learn_more_Strip">
                <div className="container">
                    <div className="learn_more_content" data-aos="fade-up">
                        <p><a href>Click Here</a> to see some FAQ's about owning a HuntVe 4x4</p>
                    </div>
                </div>
            </section>

        </>
    )
}

export default About
