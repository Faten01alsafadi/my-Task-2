import styles from "./TestimonialsCard.module.css";
function TestimonialsCard(props) {
  return (
    <div className={styles.testimonialscard}>
   <div className={styles.testimonialscardContainer}>
       <div className={styles.imgContainer}>
        <div className={styles.imgBorder}>
            <img src={props.img} alt="" />
        </div>
      </div>
      <h1>{props.title}</h1>
      <div className={styles.stars}>
        <img src={props.icon} alt="star" />

        <img src={props.icon} alt="star" />

        <img src={props.icon} alt="star" />

        <img src={props.icon} alt="star" />

        <img src={props.icon} alt="star" />
      </div>
      <p>{props.description}</p>
   </div>
    </div>
  );
}

export default TestimonialsCard;
