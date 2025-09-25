
import { useState, useEffect } from "react";
import styles from "./Slider.module.css";
import TestimonialsCard from "../TestimonialsCard/TestimonialsCard";

function Slider({ leftArrow, rightArrow, cardData }) {
  const [current, setCurrent] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);


  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowWidth <= 768;
  const isTablet = windowWidth <= 1024 && windowWidth >= 769;

  const prev = () => {
    setCurrent(current === 0 ? 0 : current - 1);
  };

  const next = () => {
    if (isMobile) {
      setCurrent(current === cardData.length - 1 ? cardData.length - 1 : current + 1);
    } else if (isTablet) {
      setCurrent(current >= cardData.length - 2 ? cardData.length - 2 : current + 1);
    } else {
      setCurrent(current >= cardData.length - 3 ? cardData.length - 3 : current + 1);
    }
  };

  return (
    <div className={styles.slider}>
      <div className={styles.arrowBorder}>
        <button onClick={prev} className={styles.leftArrow}>
          <img src={leftArrow} alt="leftArrow" />
        </button>
      </div>
      <div className={styles.testimonialsCards}>
        {cardData
          .slice(current, current + (isMobile ? 1 : isTablet ? 2 : 3))
          .map((card, index) => (
            <TestimonialsCard key={index} {...card} />
          ))}
      </div>
      <div className={styles.arrowBorder}>
        <button onClick={next} className={styles.rightArrow}>
          <img src={rightArrow} alt="rightArrow" />
        </button>
      </div>

      <div className={styles.mobileArrows}>
        <button onClick={prev} className={styles.leftArrow}>
          <img src={leftArrow} alt="leftArrow" />
        </button>
        <button onClick={next} className={styles.rightArrow}>
          <img src={rightArrow} alt="rightArrow" />
        </button>
      </div>
    </div>
  );
}

export default Slider;

