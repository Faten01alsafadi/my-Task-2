
import BenefitsCard from "../../components/BenefitsCard/BenefitsCard";

import styles from "./Benefits.module.css";
import icon17 from "../../assets/icons/Icon-17.svg";
import icon18 from "../../assets/icons/Icon-18.svg";
import icon19 from "../../assets/icons/Icon-19.svg";
import icon20 from "../../assets/icons/Icon-20.svg";
import icon21 from "../../assets/icons/Icon-21.svg";
import icon22 from "../../assets/icons/Icon-22.svg";
import Span from "../../components/Span/Span";

function Benefits(props) {
  const btnContent = "Children Deserve Bright Future";
  const cardData = [
    {icon: icon17, title: "Holistic Learning Approach", description: "Our curriculum focuses on nurturing cognitive, social, emotional, and physical development, ensuring a well-rounded education."},
    {icon: icon18, title: "Experienced Educators", description: "Our passionate and qualified teachers create a supportive and stimulating learning environment."},
    {icon: icon19, title: "Nurturing Environment", description: "We prioritize safety and provide a warm and caring atmosphere for every child."},
    {icon: icon20, title: "Play-Based Learning", description: "We believe in the power of play to foster creativity, problem-solving skills, and imagination."},
    {icon: icon21, title: "Individualized Attention", description: "Our small class sizes enable personalized attention, catering to each child's unique needs."},
    {icon: icon22, title: "Parental Involvement", description: "We foster a strong parent-school partnership to ensure seamless communication and collaboration."},
  ];
  return (
    <div className={styles.benefits}>
   <div className={styles.btnContainer}>
       <Span content={btnContent} />
   </div>
      <div className={styles.benefitText}>
        <h1>{props.BenefitsHeading}</h1>
        <p>{props.BenefitsDescription}</p>
      </div>
      <div className={styles.BenefitsCards}>
        {cardData.map((card, index) => (
          <BenefitsCard key={index} {...card} />
        ))}
      </div>
    </div>
  );
}

export default Benefits;
