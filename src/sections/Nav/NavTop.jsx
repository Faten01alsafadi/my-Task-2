import ArrowIcon from "../../assets/icons/ArrowIcon.svg";
import Abstract1 from "../../assets/icons/Abstract Design1.svg";
import Abstract2 from "../../assets/icons/Abstract Design-2.svg";
import Abstract3 from "../../assets/icons/Abstract Design-3.svg";
import Abstract4 from "../../assets/icons/Abstract Design-4.svg";
import styles from './NavTop.module.css';
function NavTop({text}) {
  return (
    <div className={styles.navTop}>
      <p className={styles.animatedText}>{text}</p>
      <img src={ArrowIcon} alt="ArrowIcon" />
      <div className={styles.layer}>
        <img className={styles.Abstract1} src={Abstract1} alt="" />
       <div className={styles.imgcontainer}>
         <img className={styles.img1} src={Abstract2} alt="" />

        <img className={styles.img2} src={Abstract3} alt="" />
       </div>

        <img className={styles.Abstract4} src={Abstract4} alt="" />
      </div>
    </div>
  );
}

export default NavTop;
