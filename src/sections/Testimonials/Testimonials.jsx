

import TestimonialsCard from "../../components/TestimonialsCard/TestimonialsCard";
import styles from "./Testimonials.module.css"
import Slider from "../../components/Slider/Slider";
import leftArrowImg from "../../assets/icons/Icon-24.svg"
import rightArrowImg from "../../assets/icons/Icon-23.svg"
import Span from "../../components/Span/Span";
function Testimonials(props) {
    
  const leftArrow =leftArrowImg
  const rightArrow =rightArrowImg
      const cardData = [
        {img: "/assest/img/Icon(3).png",icon : "/assest/img/Shape-1.svg", title: "Jennifer B", description: "Little Learners Academy has been a second home for my child. The caring staff and engaging programs have made her excited to go to school every day!"},
        {img: "/assest/img/Icon(4).png",icon : "/assest/img/Shape-1.svg", title: "David K", description: "Choosing Little Learners Academy for my daughter was the best decision. She has thrived in their nurturing and stimulating environment."},
        {img: "/assest/img/Icon(5).png",icon : "/assest/img/Shape-1.svg", title: "Emily L", description: "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers."},
        {img: "/assest/img/avatar-7.png",icon : "/assest/img/Shape-1.svg", title: "Goerge Andomie", description: "I am grateful for the supportive and dedicated teachers,Little Learners Academy has been a second home for my child"},
        {img: "/assest/img/avatar-8.png",icon : "/assest/img/Shape-1.svg", title: "Ammy burger", description: "She has thrived in their nurturing and stimulating environment."},
        {img: "/assest/img/avatar-9.png",icon : "/assest/img/Shape-1.svg", title: "Sofy pizza", description: "The caring staff and engaging programs have made her excited to go to school every day!"},
      ];
  
    const btnContent = "Their Happy Words 🤗";
  return (
      <div className={styles.testimonials}>
   <div className={styles.btnContainer}>
       <Span content={btnContent} />
   </div>
      <div className={styles.testimonialsText}>
        <h1>{props.TestimonialsHeading}</h1>
        <p>{props.TestimonialsDescription}</p>
      </div>
    <Slider leftArrow={leftArrow} rightArrow={rightArrow}   cardData={cardData}/>
    </div>
  )
}

export default Testimonials
