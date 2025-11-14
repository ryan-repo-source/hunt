import { Col, Row, Card } from 'antd'
import React, { useEffect } from 'react'
import data from '../dummyData/accessories_data.json'
import AOS from 'aos';
import 'aos/dist/aos.css';

const Accessories = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: false,
        });
    }, []);
    return (
        <>
            <section className='accessory-banner'>
                <div className='container'>
                    <Row justify={'center'}>
                        <Col md={18} span={24}>
                            <Row gutter={80}>
                                <Col lg={12} span={24}>
                                    <div className='acces-cont' data-aos="fade-right">
                                        <h2>ACCESSORIES</h2>
                                        <p>Dressing up your HuntVe All-Electric <br />UTV is easier than ever.</p>
                                    </div>
                                </Col>
                                <Col lg={12} span={24}>
                                    <img src='images/access-banner.png' data-aos="fade-left" />
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                </div>
            </section>
            <section className='access-secc'>
                <div className="container">
                    <Row justify={'center'}>
                        <Col md={20} span={24}>
                            <Row gutter={[22, 22]} justify="center">
                                {data.map((item, index) => {
                                    if (index < 3) {
                                        return <Col key={index} xs={24} sm={12} md={8}>
                                            <Card className="access-card" data-aos="fade-up" data-aos-delay={index * 300} cover={<img alt={item.title} src={item.image} className="access-image" />}>
                                                <h3 className="access-title">{item.title}</h3>
                                                <ul className="access-features">
                                                    {item.features.map((feature, featureIndex) => (
                                                        <li key={featureIndex}>{feature}</li>
                                                    ))}
                                                </ul>
                                            </Card>
                                        </Col>
                                    }

                                })}
                            </Row>
                        </Col>
                    </Row>
                </div>
            </section>
            <section className='access-secc white'>
                <div className="container">
                    <Row justify={'center'}>
                        <Col md={20} span={24}>
                            <Row gutter={[22, 22]} justify="center">
                                {data.map((item, index) => {
                                    if (index < 6 && index > 2) {
                                        return <Col key={index} xs={24} sm={12} md={8}>
                                            <Card className="access-card" data-aos="fade-up" data-aos-delay={(index - 3) * 300} cover={<img alt={item.title} src={item.image} className="access-image" />}>
                                                <h3 className="access-title">{item.title}</h3>
                                                <ul className="access-features">
                                                    {item.features.map((feature, featureIndex) => (
                                                        <li key={featureIndex}>{feature}</li>
                                                    ))}
                                                </ul>
                                            </Card>
                                        </Col>
                                    }

                                })}
                            </Row>
                        </Col>
                    </Row>
                </div>
            </section>
            <section className='access-secc'>
                <div className="container">
                    <Row justify={'center'}>
                        <Col span={24}>
                            <Row gutter={[22, 22]} justify="center">
                                {data.map((item, index) => {
                                    if (index < 9 && index > 5) {
                                        return <Col key={index} xs={24} sm={12} md={8}>
                                            <Card className="access-card" data-aos="fade-up" data-aos-delay={(index - 6) * 300} cover={<img alt={item.title} src={item.image} className="access-image" />}>
                                                <h3 className="access-title">{item.title}</h3>
                                                <ul className="access-features">
                                                    {item.features.map((feature, featureIndex) => (
                                                        <li key={featureIndex}>{feature}</li>
                                                    ))}
                                                </ul>
                                            </Card>
                                        </Col>
                                    }

                                })}
                            </Row>
                        </Col>
                    </Row>
                </div>
            </section>
            <section className='access-secc white'>
                <div className="container">
                    <Row justify={'center'}>
                        <Col md={20} span={24}>
                            <Row gutter={[22, 22]} justify="center">
                                {data.map((item, index) => {
                                    if (index < 12 && index > 8) {
                                        return <Col key={index} xs={24} sm={12} md={8}>
                                            <Card className="access-card" data-aos="fade-up" data-aos-delay={(index - 9) * 300} cover={<img alt={item.title} src={item.image} className="access-image" />}>
                                                <h3 className="access-title">{item.title}</h3>
                                                <ul className="access-features">
                                                    {item.features.map((feature, featureIndex) => (
                                                        <li key={featureIndex}>{feature}</li>
                                                    ))}
                                                </ul>
                                            </Card>
                                        </Col>
                                    }

                                })}
                            </Row>
                        </Col>
                    </Row>
                </div>
            </section>
        </>
    )
}

export default Accessories
