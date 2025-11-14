import { Col, Row, Select, Spin } from 'antd';
import React, { useState, useEffect, useCallback } from 'react';
import FilterSidebar from '../components/ShopComponents/FilterSidebar';
import ProductCard from '../components/ShopComponents/ProductCard';
// import parts from '../dummyData/product.json';

const { Option } = Select;

const Shop = () => {
    // const [visibleProducts, setVisibleProducts] = useState(12);
    // const [loading, setLoading] = useState(false);

    // const loadMoreProducts = useCallback(() => {
    //     if (loading) return;
    //     setLoading(true);
    //     setTimeout(() => {
    //         setVisibleProducts(prev => prev + 6);
    //         setLoading(false);
    //     }, 1000);
    // }, [loading]);
    // const handleScroll = () => {
    //     if (window.innerHeight + document.documentElement.scrollTop === document.documentElement.offsetHeight) {
    //         if (visibleProducts < parts.length) {
    //             loadMoreProducts();
    //         }
    //     }
    // };

    // useEffect(() => {
    //     window.addEventListener('scroll', handleScroll);
    //     return () => window.removeEventListener('scroll', handleScroll);
    // }, [handleScroll]);

    return (
        <>
            <section className="inner_banner">
                <img src="images/shop-banner.png" alt="Dealer Banner" />
                <div className="banner_overlay">
                    <div className="container">
                        <h4>Shop Parts</h4>
                    </div>
                </div>
            </section>
            <section className='parts-listing-sec'>
                <div className='container'>
                    <Row gutter={{ md: 30, lg: 30, lg: 60, xs: 0, }} align={'top'} justify={'space-between'}>
                        <Col xl={5} lg={6} md={7} span={24} style={{ position: 'sticky', top: '30px', zIndex: 999, }}>
                            <FilterSidebar />
                        </Col>
                        <Col xl={18} lg={18} md={17} span={24}>
                            <div
                                className='sort-by-select'
                                style={{ width: 200, marginLeft: 'auto' }}
                            >
                                <Select
                                    defaultValue="Default"
                                    style={{ width: 200, height: 38 }}
                                >
                                    <Option value="latest">Latest</Option>
                                    <Option value="oldest">Oldest</Option>
                                    <Option value="price-asc">Price (Low to High)</Option>
                                    <Option value="price-desc">Price (High to Low)</Option>
                                    <Option value="popularity">Popularity</Option>
                                </Select>
                            </div>
                            <Row gutter={[{ xs: 8, sm: 10, md: 20, lg: 50 }, { xs: 8, sm: 10, md: 20, lg: 50 }]}>
                                {/* {parts.slice(0, visibleProducts).map((item, index) => {
                                    return (
                                        <Col key={index} md={12} lg={8} span={24}>
                                            <ProductCard {...item} />
                                        </Col>
                                    );
                                })} */}
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/1.png'} title={'Front Brake Pad Set 2013 - 2024 Models #H02451'} price={'$59.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/2.png'} title={'Rear Brake Pad Set 2013 - 2024 Models #H00883'} price={'$109.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/3.png'} title={'Inner Cv Boot Kit #H00115'} price={'$45.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/4.png'} title={'Outer  CV Boot Kit #H00110'} price={'$45.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/5.png'} title={'Front CV Guard Set 2013 - 2024 Models #H02495'} price={'$269.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/6.png'} title={'CV Axle Shaft for 2018 - 2024 #H010(51),(52) or (53)'} price={'$189.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/7.png'} title={'Front Wheel Bearing and Seals Kit 2013 - 2024 #H00751'} price={'$79.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/8.png'} title={'Rear Wheel Bearing and Seals Kit 2013 - 2024 #H02568'} price={'$84.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/9.png'} title={'Ball Joint Assembly 2013 - 2024 #H02731'} price={'$45.92'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/10.png'} title={'Front Bushing Kit 2013 - 2024(X16) #H02072(x8)'} price={'$199.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/11.png'} title={'Tie Rod End for 2017 - 2024 Models #H02435'} price={'$59.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/12.png'} title={'Tie Rod End for 2017 - 2024 Models #H02435'} price={'$329.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/13.png'} title={'Master Cylinder 2013 - 2024 #H00828'} price={'$199.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/14.png'} title={'AC Charger Port #H00089'} price={'$65.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/15.png'} title={'Outer Driver Side Door Handle #H02321'} price={'$39.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/16.png'} title={'Outer Passenger Side Door Handle #H02322'} price={'$39.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/17.png'} title={'3.0 TSX Electric DC Motor Controller with Bluetooth #H01210'} price={'$849.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/18.png'} title={'TSX 3.0 Motor Controller Upgrade kit with Bluetooth #H01217'} price={'$1899.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/19.png'} title={'TSX 3.0 Motor Controller Upgrade kit with Bluetooth #H01217'} price={'$1899.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/20.png'} title={'Differential Transaxle (non locking) #H02497'} price={'$520.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/21.png'} title={'Locking Differential Transaxle #H01113'} price={'$1,048.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/22.png'} title={'Differential Locker (All models) #H00178'} price={'$649.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/23.png'} title={'Rear View For Mirror #H02556'} price={'$99.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/24.png'} title={'Mirror Upgrade #H02550'} price={'$84.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/25.png'} title={'Overhead 2 Gun Rack 2017 - 2024 #H02073'} price={'$399.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/26.png'} title={'Front Led Headlight Bulbs (pair) 2017-2024 models #H00565(x2)'} price={'$59.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/27.png'} title={'M - COR4 Throttle Speed Control #H00741'} price={'$159.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/28.png'} title={'Front Brake Pad set 2006 - 2012 Models #H00266'} price={'$114.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/29.png'} title={'Rear Drum Brake Shoe set #H00357'} price={'$184.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/30.png'} title={'Master Cylinder 2006 - 2012 #H00175'} price={'$249.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/31.png'} title={'Front Bushing Kit - 2006 - 2016 #H04000'} price={'$149.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/32.png'} title={'Rear Leaf Bushing Kit - 2006 - 2012 #H00283(x12) #H00288(x6)'} price={'$82.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/33.png'} title={'Tie Rod End 2008 - 12 #H00183'} price={'$49.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/34.png'} title={'Ball Joint 2006 - 2012 #H00227'} price={'$39.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/35.png'} title={'2017+ Bed Panel Passenger Side (Color options) #H01030'} price={'$270.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/36.png'} title={'2017+ Bed Panel Driver Side (Color options) #H01031'} price={'$270.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/37.png'} title={'2017+ Front Body Cowl (Color option) #H01116'} price={'$458.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/38.png'} title={'2008 - 2016 Rear Facing Seat Bottom (1 Piece) - Black Only #H00377'} price={'$369.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/39.png'} title={'HuntVe Black Cap #H00413'} price={'$19.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/40.png'} title={'2008 - 2016 Rear Facing Seat Backs (2 Pieces) - Black Only'} price={'$109.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/41.png'} title={'2008 - 2016 Front Seat Bottom (1 Piece) - Black Only'} price={'$369.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/42.png'} title={'2008 - 2016 Front Seat Back (1 Piece) Black Only'} price={'$250.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/43.png'} title={'LED Tail Lights Set (2006 - 2012) #H01014'} price={'$139.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/44.png'} title={'Headlight Assembly Replacement (Passenger Side)'} price={'$145.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/45.png'} title={'Headlight Assembly Replacement (Driver Side)'} price={'$145.00'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/46.png'} title={'Retractable Seat Belts (For 2 Passengers)'} price={'$99.00'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/47.png'} title={'3 - in -1 Facing/Flat Bed/Cargo Bed Seat Kit Combo'} price={'$1,695.00'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/48.png'} title={'Single Point Water Fill Hand Pump Only #H02451'} price={'$65.00'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/49.png'} title={'M - COR1 Throttle Speed Control #H00314'} price={'$299.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/50.png'} title={'Hinged Fold Down Flip Windshield (Polymer)'} price={'$250.00'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/51.png'} title={'Battery Cable Set, 2 Gauge (6 Cables) for 8 - 6V Pack'} price={'$189.00'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/52.png'} title={'Battery Cable Set, 2 Gauge (6 Cables) for 8 - 6V Pack'} price={'$189.00'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/53.png'} title={'Battery Cable Set, 2 Gauge (4 Cables) for 8 - 6V'} price={'$169.00'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/54.png'} title={'Round LED Lights'} price={'$120.00'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/55.png'} title={'Glass Windshield'} price={'$702.00'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/56.png'} title={'Roof Mounted Basket'} price={'$455.00'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/50.png'} title={'Hinged Fold Down Flip Windshield (Polymer)'} price={'$250.00'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/57.png'} title={'Heavy Duty Steel Bed With Drop Slide #H01044'} price={'$1299.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/58.png'} title={'14” LED light Bar #H02451'} price={'$269.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/59.png'} title={'22” LED Light Bar #H02451'} price={'$329.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/60.png'} title={'Winch and Custom Mount Plate'} price={'$799.98'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/61.png'} title={'Single point Water Fill System With Head Pump (9 - 8V)'} price={'$350.00'} />
                                </Col>
                                <Col md={12} lg={8} span={24}>
                                    <ProductCard image={'parts/62.png'} title={'Hood Rack'} price={'$678.00'} />
                                </Col>
                            </Row>
                            {/* {loading && (
                                <div style={{ textAlign: 'center', marginTop: '20px' }}>
                                    <div className="custom-spinner"></div>
                                </div>
                            )} */}
                        </Col>
                    </Row>
                </div>
            </section>
        </>
    );
};

export default Shop;
