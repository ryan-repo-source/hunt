import { Col, Row } from 'antd';
import React, { useState, useEffect, useCallback } from 'react';
// import gallery from '../dummyData/gallery.json';
import GalleryBox from '../components/HelperComponents/GalleryBox';

const Gallery = () => {
    // const [visibleImages, setVisibleImages] = useState(12);
    // const [loading, setLoading] = useState(false);

    // const loadMoreImages = useCallback(() => {
    //     if (loading) return;
    //     setLoading(true);
    //     setTimeout(() => {
    //         setVisibleImages(prev => prev + 6);
    //         setLoading(false);
    //     }, 1000);
    // }, [loading]);

    // const handleScroll = () => {
    //     if (window.innerHeight + document.documentElement.scrollTop === document.documentElement.offsetHeight) {
    //         if(visibleImages < gallery.length){
    //             loadMoreImages();
    //         }
    //     }
    // };

    // useEffect(() => {
    //     window.addEventListener('scroll', handleScroll);
    //     return () => window.removeEventListener('scroll', handleScroll);
    // }, [handleScroll]);

    // const renderLoadingGrid = () => {
    //     const loadingItems = [];
    //     for (let i = 0; i < 6; i++) {
    //         loadingItems.push(
    //             <Col key={i} lg={8} md={12} span={24}>
    //                 <div className="gallery-loading-item">
    //                     <div className="loading-placeholder" />
    //                 </div>
    //             </Col>
    //         );
    //     }
    //     return loadingItems;
    // };

    return (
        <>
            <section className="inner_banner">
                <img src="/images/gallery-banner.png" alt="Dealer Banner" />
                <div className="banner_overlay">
                    <div className="container">
                        <h4>Image Gallery</h4>
                    </div>
                </div>
            </section>
            <section className='gallery-sec'>
                <div className='container'>
                    <Row gutter={[{md:40, xs: 10}, {md:40, xs: 10}]}>
                        {/* {gallery.slice(0, visibleImages).map((img, index) => (
                            <Col key={index} lg={8} md={12} span={24}>
                                <GalleryBox {...img} />
                            </Col>
                        ))}
                        {loading && renderLoadingGrid()} */}
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/1.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/2.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/3.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/4.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/5.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/6.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/7.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/8.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/9.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/10.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/11.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/12.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/13.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/14.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/15.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/16.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/17.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/18.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/19.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/20.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/21.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/22.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/23.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/24.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/25.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/26.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/27.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/28.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/29.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/30.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/31.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/32.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/33.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/34.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/35.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/36.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/37.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/38.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/39.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/40.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/41.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/42.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/43.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/44.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/45.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/46.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/47.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/48.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/49.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/50.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/51.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/52.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/53.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/54.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/55.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/56.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/57.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/58.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/59.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/60.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/61.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/62.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/63.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/64.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/65.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/66.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/67.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/68.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/69.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/70.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/71.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/72.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/73.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/74.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/75.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/76.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/77.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/78.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/79.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/89.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/80.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/81.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/82.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/83.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/84.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/85.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/86.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/87.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/88.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/89.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/90.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/91.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/92.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/93.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/94.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/95.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/96.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/97.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/98.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/99.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/100.png'} />
                        </Col>
                        <Col lg={8} md={12} span={24}>
                            <GalleryBox image={'/gallery/101.png'} />
                        </Col>
                    </Row>
                </div>
            </section>
        </>
    );
};

export default Gallery;
