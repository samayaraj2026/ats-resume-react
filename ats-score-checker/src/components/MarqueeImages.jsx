import React from 'react';
import './MarqueeImages.css';
import img1 from "../assets/logos-1.png"
import img2 from "../assets/logos-2.png"
import img3 from "../assets/logos-3.png"
import img4 from "../assets/logos-4.png"
const MarqueeImages = () => {
  const arr = [img1, img2, img3, img4]
  return (
    <div className="marquee-container">
      <div className="marquee-content">
        {arr.map((img, index) => (
          <img key={`img1-${index}`} src={img} alt={`logo-${index}`} className="marquee-img" />
        ))}
        {arr.map((img, index) => (
          <img key={`img2-${index}`} src={img} alt={`logo-dup-${index}`} className="marquee-img" aria-hidden="true" />
        ))}
        {arr.map((img, index) => (
          <img key={`img2-${index}`} src={img} alt={`logo-dup-${index}`} className="marquee-img" aria-hidden="true" />
        ))}
        {arr.map((img, index) => (
          <img key={`img2-${index}`} src={img} alt={`logo-dup-${index}`} className="marquee-img" aria-hidden="true" />
        ))}
        {arr.map((img, index) => (
          <img key={`img2-${index}`} src={img} alt={`logo-dup-${index}`} className="marquee-img" aria-hidden="true" />
        ))}
      </div>
    </div>
  );
};

export default MarqueeImages;
