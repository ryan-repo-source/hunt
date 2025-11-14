import React, { useState } from 'react'
import { Row, Col } from "antd";
import Specification from '../components/HelperComponents/Specification';
import SidebarTabs from '../components/ModelComp/SidebarTabs';

const GameChanger = () => {

    const [models, setModelImg] = useState(1);
    const setModel = () => {
        models === 1 ? setModelImg(2) : setModelImg(1)
    }
    const Tabitems = [
        {
            key: "1",
            label: "STANDARD EQUIPMENT",
            children: (
                <div className='tab-content'>
                    <h2>STANDARD <span>EQUIPMENT</span></h2>
                    <ul>
                        <li>72 Volt Electric System</li>
                        <li>36 HP-Dual Direct Drive SepEx Motors (18 HP Frt, 18 HP Rear)</li>
                        <li>Dual High Output Controller System - 1,200 AMP Rated with Bluetooth App</li>
                        <li>Digital Battery State of Charge Meter with Bluetooth App</li>
                        <li>9 - 8 Volt HD FLA Ranger Batteries (204 AH)</li>
                        <li>On-Board Automatic Charger with Battery Maintainer and Bluetooth App</li>
                        <li>12 Volt Power Point and USB Port</li>
                        <li>LED Head and Tail Lights with Brake Lights</li>
                        <li>Dimmable Electronic Digital Dash Display Time - Trip - MPH</li>
                        <li>Heavy Duty Adjustable Coil Over Shocks</li>
                        <li>4-Wheel Independent Suspension - Dual A-Arm Front and Rear</li>
                        <li>Durable Self Adjusting Rack and Pinion Steering</li>
                        <li>Front & Rear Differential Guard</li>
                    </ul>
                </div>
            ),
        },
        {
            key: "2",
            label: "SPECIFICATIONS",
            children: (
                <div className='tab-content'>
                    <h2>SPECIFICATIONS</h2>
                    <ul>
                        <li>Emergency Park Brake</li>
                        <li>Safety Half Doors</li>
                        <li>3 Point Seat Belts</li>
                        <li>Rear Receiver Hitch</li>
                        <li>Powder Coated High Strength Steel Chassis</li>
                        <li>1.75" Upper Tubular Steel Brush Guard</li>
                        <li>Polymer Construction Camouflaged Body</li>
                        <li>25x8x12 Front and 25x10x12 Rear 8ply Tires</li>
                        <li>Single Point Battery Fill System</li>
                        <li>47 x 30 x 11 Electric Power Dump Bed</li>
                        <li>Dual Cup Holder</li>
                        <li>Single XL Bench Seat</li>
                        <li>2 Passenger Capacity</li>
                    </ul>

                </div>
            ),
        },
    ];
    return (
        <>
            <section className="inner_banner">
                <img src="images/about-inner.png" />
                <div className="banner_overlay">
                    <div className="container">
                        <h2>GAME CHANGER</h2>
                        <h3>ALL-ELECTRIC 4X4</h3>
                    </div>
                </div>
            </section>
            <section className='game-chnger-sec'>
                <div className='container'>
                    <Row align={'middle'}>
                        <Col md={13} span={24}>
                            <div className='chgnr-cont'>
                                <h3>GAME CHANGER ALL-ELECTRIC 4X4 UTILITY VEHICLE</h3>
                                <div className='base-mrp'>BASE MSRP: <span>$24,325</span></div>
                                <p><b>Plus Optional Equipment and Destination Charges</b></p>
                                <p>The all new HuntVe 4x4 Game Changer™ is the planet’s most dynamic electric 4x4 UTV. With dual direct drive motors, no single motor electric UTV can compete with the smooth power that comes from this 72 volt stealth machine.</p>
                                <p>Forget for a moment the fact that the 38 HP available is more torque than almost all gasoline powered UTVs have in this size category - the ride of the double wishbone 4-wheel independent suspension, 1200 lb hauling capacity and the best in class off road range combines to create the ultimate driving machine. </p>
                                <a className='theme-btn'>Download Owner Manual</a>
                            </div>
                        </Col>
                        <Col md={11} span={24}>
                            <div className='chnge-img'>
                                <img src='images/game_changer_sd.jpg' />
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>
            <section className='speciftin-tabs'>
                <div className='container'>
                    <Row justify={'center'}>
                        <Col md={14} span={24}>
                            <Specification items={Tabitems} />
                        </Col>
                    </Row>
                </div>
            </section>
            <section className='model-editor'>
                <div className='container'>
                    <Row gutter={[12, 12]}>
                        <Col md={12} span={24}>
                            <SidebarTabs setModel={setModel} />
                            <button className='theme-btn setting-btn'>
                                Save This Setting
                            </button>
                        </Col>
                        <Col md={12} span={24}>
                            <div className='vaertin-img'>
                                <img src={`/models/var${models}.jpg`} />
                            </div>
                        </Col>
                    </Row>
                </div>
            </section>
        </>
    )
}

export default GameChanger
