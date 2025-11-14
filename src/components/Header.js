import React, { useEffect, useState } from 'react'
import { Row, Col, Menu, Drawer } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import { Link, useLocation } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import $ from 'jquery';



const Header = () => {

    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: false,
        });
    }, []);

    const [drawerVisible, setDrawerVisible] = useState(false);
    const { pathname } = useLocation();
    const toggleDrawer = () => {
        setDrawerVisible(!drawerVisible);
    };

    useEffect(() => {
        setDrawerVisible(false);
        $('.ant-menu-item-selected').removeClass('ant-menu-item-selected');
    }, [pathname])
    return (
        <header data-aos="fade-down">
            <div className="topSec">
                <div className="container">
                    <Row>
                        <Col span={24}>
                            <div className="top-bar-left">
                                <ul>
                                    <li><a href><i className="fas fa-phone" aria-hidden="true" /> Call Us At: 888 554 5953</a></li>
                                    <li><a href><i className="fas fa-envelope" aria-hidden="true" /> Email Us At: info@huntve.com</a></li>
                                </ul>
                            </div>
                        </Col>
                    </Row>
                </div>
            </div>
            <div className="menuSec_header">
                <div className="container">
                    <Row align="middle">
                        <Col xs={0} sm={0} md={10}>
                            <div className="menuSec desktop-menu">
                                <Menu mode="horizontal">
                                    <Menu.Item key="home">
                                        <Link to="/">Home</Link>
                                    </Menu.Item>
                                    <Menu.Item key="about">
                                        <Link to="/about">About</Link>
                                    </Menu.Item>
                                    <Menu.Item key="accessories">
                                        <Link to="/accessories">Why Huntve</Link>
                                    </Menu.Item>
                                    <Menu.SubMenu
                                        key="models"
                                        title={<Link to="/huntive-models" className="submenu-link">Models</Link>}
                                        className="custom-dropdown"
                                    >
                                        <Menu.Item key="electra-lithium">
                                            <Link to="/huntive-models">Electra Lithium 4x4</Link>
                                        </Menu.Item>
                                        <Menu.Item key="game-changer-utility">
                                            <Link to="/huntive-models">Game Changer 4x4 Utility</Link>
                                        </Menu.Item>
                                        <Menu.Item key="game-changer-crew">
                                            <Link to="/huntive-models">Game Changer 4x4 Crew</Link>
                                        </Menu.Item>
                                        <Menu.Item key="terlingua-utility">
                                            <Link to="/huntive-models">Terlingua 4x4 Utility</Link>
                                        </Menu.Item>
                                        <Menu.Item key="terlingua-crew">
                                            <Link to="/huntive-models">Terlingua 4x4 Crew</Link>
                                        </Menu.Item>
                                        <Menu.Item key="switchback-hybrid">
                                            <Link to="/huntive-models">Switchback 4x4 Hybrid-Electric Crew</Link>
                                        </Menu.Item>
                                        <Menu.Item key="onrange-utility">
                                            <Link to="/huntive-models">Onrange 4x2 Utility</Link>
                                        </Menu.Item>
                                        <Menu.Item key="onrange-crew">
                                            <Link to="/huntive-models">Onrange 4x2 Crew</Link>
                                        </Menu.Item>
                                        <Menu.Item key="onrange-hybrid-crew">
                                            <Link to="/huntive-models">Onrange 4x2 Hybrid-Electric Crew</Link>
                                        </Menu.Item>
                                    </Menu.SubMenu>
                                    <Menu.Item key="dealer">
                                        <Link to="/find-dealer">Where To Buy</Link>
                                    </Menu.Item>
                                </Menu>
                            </div>
                        </Col>


                        <Col xs={16} sm={16} md={4}>
                            <div className="header-logo">
                                <Link to="/">
                                    <img src="/images/logo.png" alt="img" />
                                </Link>
                            </div>
                        </Col>

                        <Col xs={0} sm={0} md={8}>
                            <div className="menuSec desktop-menu">
                                <Menu mode="horizontal">
                                    <Menu.Item key="shop-parts">
                                        <Link to="/shop-parts">Shop Parts</Link>
                                    </Menu.Item>
                                    <Menu.Item key="gallery">
                                        <Link to="/gallery">Photo Gallery</Link>
                                    </Menu.Item>
                                    <Menu.Item key="faq">
                                        <Link to="/">FAQ</Link>
                                    </Menu.Item>
                                    <Menu.Item key="contact">
                                        <Link to="/contact">Contact</Link>
                                    </Menu.Item>
                                </Menu>
                            </div>
                        </Col>

                        <Col xs={6} sm={6} md={2}>
                            <div className="cart_icon">
                                <a href="#">
                                    <i className="fas fa-shopping-cart" aria-hidden="true" />
                                    <span>0</span>
                                </a>
                            </div>
                        </Col>

                        {/* Mobile Menu Icon */}
                        <Col xs={2} sm={2} md={0}>
                            <div className="mobile-menu-icon" onClick={toggleDrawer}>
                                <MenuOutlined style={{ fontSize: 25 }} />
                            </div>
                        </Col>
                    </Row>
                </div>

                {/* Drawer for Mobile Menu */}
                <Drawer
                    title="Menu"
                    placement="right"
                    onClose={toggleDrawer}
                    visible={drawerVisible}
                >
                    <Menu mode="vertical">
                        <Menu.Item key="home">
                            <Link to="/">Home</Link>
                        </Menu.Item>
                        <Menu.Item key="about">
                            <Link to="/about">About</Link>
                        </Menu.Item>
                        <Menu.Item key="accessories">
                            <Link to="/accessories">Why Huntve</Link>
                        </Menu.Item>
                        <Menu.Item key="models">
                            <Link to="/huntive-models">Models</Link>
                        </Menu.Item>
                        <Menu.Item key="dealer">
                            <Link to="/find-dealer">Where To Buy</Link>
                        </Menu.Item>
                        <Menu.Item key="shop-parts">
                            <Link to="/shop-parts">Shop Parts</Link>
                        </Menu.Item>
                        <Menu.Item key="gallery">
                            <Link to="/gallery">Photo Gallery</Link>
                        </Menu.Item>
                        <Menu.Item key="faq">
                            <Link to="/">FAQ</Link>
                        </Menu.Item>
                        <Menu.Item key="contact">
                            <Link to="/contact">Contact</Link>
                        </Menu.Item>
                    </Menu>
                </Drawer>
            </div>
        </header>

    )
}

export default Header
