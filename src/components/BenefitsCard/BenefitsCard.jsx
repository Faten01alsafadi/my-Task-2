import styles from './BenefitsCard.module.css'

function BenefitsCard(props) {
  return (
    <div className={styles.benefitsCard}>
      <div className={styles.layer}>
        <img src={props.icon} alt="icon" />

      </div>
      <h1>{props.title}</h1>
      <p>{props.description}</p>
    </div>
  )
}

export default BenefitsCard
