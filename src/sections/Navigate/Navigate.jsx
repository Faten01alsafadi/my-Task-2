
import NavigateCard from "../../components/NavigateCard/NavigateCard";
import styles from "./Navigate.module.css"
import Span from "../../components/Span/Span";

function Navigate(props) {
    const btnContent = "Explore More";
      const cardData = [
        {btn:"Learn More ",img: "/assest/img/Container(2).png", title: "About Us", description: "Discover our Mission, Values, and our unwavering commitment to providing the best learning experience for your child. Learn about our passionate educators and our engaging approach to early education."},
        {btn:"Learn More ",img: "/assest/img/Container(2).png", title: "Academics", description: "Delve into our comprehensive academic programs designed to stimulate young minds, foster creativity, and encourage a love for learning. Explore our well-rounded curriculum that nurtures both intellectual and social development."},
        {btn:"Learn More ",img: "/assest/img/Container(2).png", title: "Student Life", description: "Peek into the vibrant and enriching world of Student Life at Little Learners Academy. Discover the array of extracurricular activities, arts and crafts, sports, and social events that make our school experience truly memorable."},
        {btn:"Learn More ",img: "/assest/img/Container(2).png", title: "Admissions", description: "Learn about our Enrollment Process and how to secure your child's place at Little Learners Academy. Find information about our admission requirements, application deadlines, and available spaces."},
      ];
  return (
    <div className={styles.navigate}>
       <div className={styles.btnContainer}>
        <Span content={btnContent} />
      </div>
      <div className={styles.navigateText}>
        <h1>{props.NavigateHeading}</h1>
        <p>{props.NavigateDescription}</p>
      </div>
       <div className={styles.NavigateCards}>
        {cardData.map((card, index) => (
          <NavigateCard key={index} {...card} />
        ))}
      </div>
    </div>
  )
}

export default Navigate

