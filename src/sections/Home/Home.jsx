import styles from "./Home.module.css";

function Home(props) {
  return (
    <div className={styles.home}>
      <div className={styles.homeContainer}>
        <div className={styles.imgContainer}>
          <img src={props.imgContainer} alt="imgContainer" />
        </div>
        <div className={styles.textSectionContainer}>
          <div className={styles.textSection}>
            <div className={styles.textContainer}>
              <p>{props.welcome}</p>
            </div>
            <h1>{props.heading} <span>{props.highlight}</span> </h1>
            <p>{props.description}</p>
            <div className={styles.ratedContainer}>
              <div className={styles.firstRatedItem}>
                <h3>{props.Rated1} </h3>
                <p>{props.textRated1}</p>
              </div>
              <div >
                <h3>{props.Rated2} </h3>
                <p>{props.textRated2}</p>
              </div>
               <div >
                <h3>{props.Rated3} </h3>
                <p>{props.textRated3}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
