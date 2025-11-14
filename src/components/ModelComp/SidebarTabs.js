import React, { useState } from 'react';
import { Row, Col, Typography } from 'antd';
import { CaretRightOutlined } from '@ant-design/icons'
import Powertrain from './powertrainOptions';

const { Title } = Typography;

const SidebarTabs = ({setModel}) => {
    const [activeTab, setActiveTab] = useState('1');
    
    const SelectedColor = (e) => {
        const parent = e.target.parentElement.parentElement;
        parent.querySelectorAll('.selected').forEach((el) => {
            el.classList.remove('selected');
        });
        e.target.classList.add('selected');
    };
    const colors = [
        ['#003366'], ['#D9D4C5'], ['#FFddFF'], ['#3B5441'],
        ['#4B4B4B'], ['#787D8B'], ['#FF0000'], ['#D4E4E7'],
        ['#000000'], ['#6093AB']
    ];

    const standard_seat = [
        ['#003366'], ['#D9D4C5'], ['#FF0000'], ['#D4E4E7'],
    ];

    const premium_seat = [
        ['#003366'], ['#D9D4C5'], ['#236d8a', '#232d3a'], ['#D4E4E7'],
    ];

    const tabsData = [
        {
            id: '1', title: 'Exterior Color', content: (
                <div className="tab-content">
                    <h2>Select Exterior Color</h2>
                    <p className="section-title">Premium Colors</p>
                    <Row gutter={[10, 10]} className="color-options">
                        {colors.map((color, index) => (
                            <Col key={index} span={6}>
                                <div
                                    className={`color-circle`}
                                    onClick={(e) => (SelectedColor(e), setModel())}
                                    style={{ background: color.length > 1 ? `linear-gradient(-45deg, ${color[0]} 50%, ${color[1]} 50%)` : color }}
                                />
                            </Col>
                        ))}
                    </Row>
                </div>
            )
        },
        {
            id: '2', title: 'Seating', content: (
                <div className="tab-content">
                    <h2>Select Seating</h2>
                    <p className="section-title">Standard Seating</p>
                    <Row gutter={[10, 10]} className="color-options">
                        {standard_seat.map((color, index) => (
                            <Col key={index} span={6}>
                                <div
                                    className={`color-circle`}
                                    onClick={(e) => (SelectedColor(e), setModel())}
                                    style={{ background: color.length > 1 ? `linear-gradient(-45deg, ${color[0]} 50%, ${color[1]} 50%)` : color }}
                                />
                            </Col>
                        ))}
                    </Row>
                    <p className="section-title mt-4">Premium Seating</p>
                    <Row gutter={[10, 10]} className="color-options">
                        {premium_seat.map((color, index) => (
                            <Col key={index} span={6}>
                                <div
                                    className={`color-circle`}
                                    onClick={(e) => (SelectedColor(e), setModel())}
                                    style={{ background: color.length > 1 ? `linear-gradient(-45deg, ${color[0]} 50%, ${color[1]} 50%)` : color }}
                                />
                            </Col>
                        ))}
                    </Row>
                </div>
            )
        },
        {
            id: '3', title: 'Powertrain', content: (
                <div className="powertrain-container">
                    <Title level={4} className="powertrain-title">
                        SELECT POWERTRAIN
                    </Title>
                    <Powertrain setModel={setModel} />
                </div>
            )
        },
        {
            id: '4', title: 'Canopy', content: (
                <div className="powertrain-container">
                    <Title level={4} className="powertrain-title">
                        SELECT Canopy
                    </Title>
                    <Powertrain setModel={setModel} />
                </div>
            )
        },
        {
            id: '5', title: 'Tires & Wheels', content: (
                <div className="powertrain-container">
                    <Title level={4} className="powertrain-title">
                        SELECT Tires & Wheels
                    </Title>
                    <Powertrain setModel={setModel} />
                </div>
            )
        },
        {
            id: '6', title: 'Windshield', content: (
                <div className="powertrain-container">
                    <Title level={4} className="powertrain-title">
                        SELECT Windshield
                    </Title>
                    <Powertrain setModel={setModel} />
                </div>
            )
        },
        {
            id: '7', title: 'Enclosures', content: (
                <div className="powertrain-container">
                    <Title level={4} className="powertrain-title">
                        SELECT Enclosures
                    </Title>
                    <Powertrain setModel={setModel} />
                </div>
            )
        },
        {
            id: '8', title: 'Mirrors', content: (
                <div className="powertrain-container">
                    <Title level={4} className="powertrain-title">
                        SELECT Mirrors
                    </Title>
                    <Powertrain setModel={setModel} />
                </div>
            )
        },
        {
            id: '9', title: 'Bag Covers', content: (
                <div className="powertrain-container">
                    <Title level={4} className="powertrain-title">
                        SELECT Bag Covers
                    </Title>
                    <Powertrain setModel={setModel} />
                </div>
            )
        },
        {
            id: '10', title: 'Steering Wheel', content: (
                <div className="powertrain-container">
                    <Title level={4} className="powertrain-title">
                        SELECT Steering Wheel
                    </Title>
                    <Powertrain setModel={setModel} />
                </div>
            )
        },
        {
            id: '11', title: 'Option/Accessories', content: (
                <div className="powertrain-container">
                    <Title level={4} className="powertrain-title">
                        SELECT Option/Accessories
                    </Title>
                    <Powertrain setModel={setModel} />
                </div>
            )
        },
        {
            id: '12', title: 'Extended Warranty', content: (
                <div className="powertrain-container">
                    <Title level={4} className="powertrain-title">
                        SELECT Extended Warranty
                    </Title>
                    <Powertrain setModel={setModel} />
                </div>
            )
        },
    ];

    return (
        <Row className="customization-container">
            <Col xs={24} sm={11} className="tabs-sidebar">
                <ul className="tabs-list">
                    {tabsData.map((tab) => (
                        <li
                            key={tab.id}
                            className={`tab-item ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {activeTab === tab.id && <CaretRightOutlined />}
                            {tab.title}
                        </li>
                    ))}
                </ul>
            </Col>
            <Col xs={24} sm={12} className="tab-content-wrapper">
                {tabsData.find((tab) => tab.id === activeTab)?.content}
            </Col>
        </Row>
    );
};

export default SidebarTabs;
