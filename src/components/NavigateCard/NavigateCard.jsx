import styles from "./NavigateCard.module.css"
import NavigateCardArrow from "../../assets/icons/Icon-23.svg"
function NavigateCard(props) {
  const arrow =NavigateCardArrow
  return (
    <div className={styles.NavigateCard}>
   <div className={styles.NavigateCardContainer}>
       <h3>{props.title}</h3>
      <div className={styles.imgContainer}><img src={props.img} alt="" /></div>
      <p>{props.description}</p>
      <div className={styles.btnContainer}>
        <button>{props.btn} </button>
        <img src={arrow} alt="" />
      </div>
   </div>
    </div>
  )
}

export default NavigateCard
