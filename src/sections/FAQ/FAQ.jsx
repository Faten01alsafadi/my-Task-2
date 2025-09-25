
import FAQCard from "../../components/FAQCard/FAQCard";
import Span from "../../components/Span/Span";
import styles from "./FAQ.module.css";

function FAQ(props) {
  const cardData = [
    {
      title: "What are the school hours at Little Learners Academy?",
      description:
        "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
    },
    {
      title: "Is there a uniform policy for students?",
      description:
        "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
    },
    {
      title: "How do you handle food allergies and dietary restrictions?",
      description:
        "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
    },
    {
      title: "What is the teacher-to-student ratio at Little Learners Academy?",
      description:
        "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
    },
    {
      title: "What extracurricular activities are available for students?",
      description:
        "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
    },
    {
      title: "How do you handle discipline and behavior management?",
      description:
        "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
    },
    {
      title: "What extracurricular activities are available for students?",
      description:
        "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
    },
    {
      title: "How do I apply for admission to Little Learners Academy?",
      description:
        "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up.",
    },
  ];
  const btnContent = "Solutions For The Doubts";
  const max = cardData.length -1
  const half = Math.floor(max/2)
  return (
    <div className={styles.FAQ}>
      <div className={styles.btnContainer}>
        <Span content={btnContent} />
      </div>
      <div className={styles.FAQText}>
        <h1>{props.FAQHeading}</h1>
        <p>{props.FAQDescription}</p>
      </div>
    <div className={styles.FAQCards}>
          <div className={styles.leftFAQCards}>
        {cardData.slice(0,half+1).map((card, index) => (
          <FAQCard key={index} {...card} />
        ))}
      </div>
       <div className={styles.rightFAQCards}>
        {cardData.slice(half+1,max).map((card, index) => (
          <FAQCard key={index} {...card} />
        ))}
      </div>
    </div>
    </div>
  );
}

export default FAQ;
