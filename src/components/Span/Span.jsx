
import styles from "./Span.module.css"
function Span({content}) {
  return (
    <div className={styles.spanContainer}>
      <span>{content}</span>
    </div>
  )
}

export default Span
