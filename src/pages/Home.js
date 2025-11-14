import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Row, Col, Collapse, Carousel } from "antd";
import { Link } from 'react-router-dom';

const { Panel } = Collapse;

const Home = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: false,
        });
    }, []);

    return (
        <>
            <section className='banner-home'>
                <Carousel autoplay>
                    <div>
                        <img src="images/banner.png" className="img-fluid main-banner-img" alt="..." />
                        <div className='banner-cont'>
                            <div className='container'>
                                <Col md={12} span={24}>
                                    <div className="banner_text">
                                        <img data-aos="fade-right" src="images/electra.png" />
                                        <h1 data-aos="fade-right">LITHIUM 4X4</h1>
                                    </div>
                                </Col>
                            </div>
                        </div>
                    </div>
                    <div>
                        <img src="images/banner2.jpg" className="img-fluid main-banner-img" alt="..." />
                        <div className='banner-cont'>
                            <div className='container'>
                                <Col md={12} span={24}>
                                    <div className="banner_text">
                                        <h2 data-aos="fade-right">Charge <span style={{ color: '#fff' }}>Into The Outdoors!</span></h2>
                                        <p>The HuntVe 4x4 line of electric and hybrid electric off road UTVs offer the highest quality and proven performance year after year. </p>
                                    </div>
                                </Col>
                            </div>
                        </div>
                    </div>
                    <div>
                        <img src="images/banner1.avif" className="img-fluid main-banner-img" alt="..." />
                        <div className='banner-cont'>
                            <div className='container'>
                                <Col md={12} span={24}>
                                    <div className="banner_text">
                                        <h2 data-aos="fade-right">ADVANCED <span style={{ color: '#fff' }}>OFF-ROAD</span></h2>
                                        <p>Revolutionary hybrid and electric utility vehicles that out perform all other alternative fuel side x sides</p>
                                    </div>
                                </Col>
                            </div>
                        </div>
                    </div>
                </Carousel>
            </section>
            <section className="why_section">
                <div className="container">
                    <Row align={'middle'}>
                        <Col lg={12} span={24}>
                            <div className="why_image">
                                <img src="images/why.png" data-aos="fade-right" />
                            </div>
                        </Col>
                        <Col lg={12} span={24}>
                            <div className="why_sec_content">
                                <h2 data-aos="fade-left">WHY&nbsp;<span>HUNTVE?</span></h2>
                                <p data-aos="fade-left">The HuntVe 4x4 line of electric and hybrid electric off road UTVs offer the highest quality and proven performance year after year. Using only the best of the best in structure and components, the HuntVe is built to last. Other manufacturers have cut corners and cost by using a single motor and noisy shaft drive system to drive their vehicles.</p>
                                <p data-aos="fade-left">The HuntVe uses dual direct drive motors that consistently deliver smooth quite power while never over powering a single motor. Word to the wise – don’t consider an electric 4x4 UTV that has only one motor.</p>
                                <Link to="/about" className="theme-btn" data-aos="fade-left">Read More</Link>
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>
            <section className="experience_Sec">
                <div className="container">
                    <div className="experience_Sec_content">
                        <div className="experiecne_heading">
                            <h6 data-aos="fade-right">Offering you the best off road</h6>
                            <h2 data-aos="fade-right">EXPERIENCE.</h2>
                        </div>
                        <div className="exp_content_p">
                            <p data-aos="fade-left">Revolutionary hybrid and electric utility vehicles that out perform all other alternative fuel side x sides .  Ask us how the HuntVe 4x4 can take you green and where you want to go.</p>
                            <a href data-aos="fade-left">Find Out More</a>
                        </div>
                    </div>
                </div>
            </section>
            <section className="our_competetive_sec">
                <div className="container">
                    <Row>
                        <Col lg={14} span={24}>
                            <div className="competetive_content">
                                <h2 data-aos="fade-right">Our <span>Competitive Advantage</span></h2>
                                <p data-aos="fade-right">If you're looking for the best stealth like and powerful electric utility vehicle for hunting or just at the ranch or property, the HuntVe side by side is perfect for you.</p>
                                <p data-aos="fade-right">The 4x4 off road capability that is standard in all our HuntVe Electric UTV will get you anywhere that is impossible for some and will insure enjoyment and performance like nothing else.</p>
                            </div>
                        </Col>
                        <Col lg={10} span={24}>
                            <div className="video_iframe">
                                <iframe data-aos="fade-left" src="https://www.youtube.com/embed/IaV1S1feeBk" title="HuntVe All-Electric 4x4 Introduction" frameBorder={0} allowFullScreen />
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>
            <section className="find_a_Dealer_Sec" style={{ backgroundImage: `url('images/find-a-dealer.png')` }}>
                <div className="container">
                    <Row justify={'center'}>
                        <Col lg={20} xl={18} xxl={16} md={24}>
                            <div className="find_dealer_content theme-heading text-center">
                                <h2 data-aos="zoom-in">Find&nbsp;<span>a Dealer</span></h2>
                                <p data-aos="zoom-in">If you're looking for the best stealth like and powerful electric utility vehicle for hunting or just at the ranch or property, the HuntVe side by side is perfect for you.</p>
                                <p data-aos="zoom-in">The 4x4 off road capability that is standard in all our HuntVe Electric UTV will get you anywhere that is impossible for some and will insure enjoyment and performance like nothing else.</p>
                                <a href className="theme-btn" data-aos="zoom-in">Reach Out to Us</a>
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>
            <section className="faqs_section">
                <div className="container">
                    <div className="faqs_content">
                        <h2 data-aos="fade-up">FREQUENTLY&nbsp;<span>ASKED QUESTIONS</span></h2>
                    </div>
                    <Row justify={'center'}>
                        <Col lg={18} md={24}>
                            <Collapse accordion className="custom-collapse" data-aos="fade-up">
                                <Panel header="Where do I get my HuntVe serviced?" key="1">
                                    <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore</p>
                                </Panel>
                                <Panel header="How far can I drive off road before I need a charge?" key="2">
                                    <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore</p>
                                </Panel>
                                <Panel header="What is the life expectancy of the battery pack and cost when they need replacement?" key="3">
                                    <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore</p>
                                </Panel>
                                <Panel header="What is the maintenance requirement for HuntVe™?" key="4">
                                    <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore</p>
                                </Panel>
                                <Panel header="Does a battery charger come with the HuntVe?" key="5">
                                    <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore</p>
                                </Panel>
                                <Panel header="What is the electricity requirement for the charger?" key="6">
                                    <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore</p>
                                </Panel>
                                <Panel header="Is auto insurance required for a HuntVe?" key="7">
                                    <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore</p>
                                </Panel>
                                <Panel header="Can I store a HuntVe for an extended period of time?" key="8">
                                    <p>At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore</p>
                                </Panel>
                            </Collapse>
                        </Col>
                    </Row>
                </div>
            </section>
        </>
    );
};

export default Home;
