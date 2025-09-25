import styles from "./FAQCard.module.css";
import plus from "../../assets/icons/Icon-26.svg";
import minus from "../../assets/icons/Icon-25.svg";
import { useState } from "react";
function FAQCard(props) {
  const [ isOpen, setIsOpen]  = useState(false);
  return (
    <div className={isOpen ? styles.faqCardOpen : styles.faqCard}>
      <div className={isOpen?styles.minusLayer:styles.plusLayer}>
        <div className={styles.plus}>
          <button onClick={() => setIsOpen(!isOpen)}>
            <img src={plus} alt="plus" />
          </button>
        </div>
        <div className={styles.minus}>
          <button onClick={() => setIsOpen(!isOpen)}>
            <img src={minus} alt="minus" />
          </button>
        </div>
      </div>
      <div className={styles.FAQCardTitle}>
        
        <h4>{props.title}</h4>
      </div>
      <div className={isOpen ? styles.open : styles.close}>
        <p>{props.description}</p>
      </div>
    </div>
  );
}

export default FAQCard;
