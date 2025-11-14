import React from 'react';
import { SlideshowLightbox } from 'lightbox.js-react';

const GalleryBox = ({ image }) => {
  return (
    <div className="gallery-img">
      <SlideshowLightbox
        items={[{ src: image }]}
        alt="Gallery Image"
      >
        <img src={image} alt="Gallery" />
      </SlideshowLightbox>
    </div>
  );
};

export default GalleryBox;
