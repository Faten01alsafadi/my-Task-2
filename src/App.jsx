import "./App.css";
import Benefits from "./sections/Benefits/Benefits";
import FAQ from "./sections/FAQ/FAQ";
import Footer from "./sections/Footer/Footer";
import Home from "./sections/Home/Home";
import Nav from "./sections/Nav/Nav";
import Navigate from "./sections/Navigate/Navigate";
import Testimonials from "./sections/Testimonials/Testimonials";
import ContactIcon1 from "./assets/icons/Icon-27.svg";
import ContactIcon2 from "./assets/icons/Icon-30.svg";
import ContactIcon3 from "./assets/icons/Icon-29.svg";
import LinksIcon1 from "./assets/icons/Icon-31.svg"
import LinksIcon2 from "./assets/icons/Icon-32.svg"
import LinksIcon3 from "./assets/icons/Icon-33.svg"
import "./splash.css";

import { useEffect, useState } from "react";

function App() {
  const homeData = {
    imgContainer: "/assest/img/Image Container.png",
    welcome: "Welcome to Little Learners Academy",
    heading: "Where Young Minds Blossom and",
    highlight: "Dreams Take Flight.",
    description:
      "Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!",
    Rated1: "+7000",
    Rated2: "+37",
    Rated3: "+15",
    textRated1: "Students Passed Out",
    textRated2: "Awards & Recognitions ",
    textRated3: "Experience Educators",
  };
  const BenefitsData = {
    BenefitsHeading: "Our Benefits",
    BenefitsDescription:
      "With a dedicated team of experienced educators, state-of-the-art facilities, and a comprehensive curriculum, we aim to lay a strong foundation for your child's future.",
  };
  const TestimonialsData = {
    TestimonialsHeading: "Our Testimonials",
    TestimonialsDescription:
      "Our testimonials are heartfelt reflections of the nurturing environment we provide, where children flourish both academically and emotionally.",
  };
  const FAQData = {
    FAQHeading: "Frequently Asked Questions",
    FAQDescription:
      "Find all the essential information you need in our FAQ section, designed to address the most frequently asked questions and help you make informed decisions for your child's education.",
  };
  const NavigateData = {
    NavigateHeading: "Navigate through our Pages",

    NavigateDescription:
      "Your gateway to discovering a wealth of valuable information about our kindergarten school, Feel free to explore and learn more about the enriching experiences that await your child at our kindergarten school",
  };
  const FooterData = {
    FooterLogo: "/assest/img/Logo.png",
    FooterText:
      "We believe in the power of play to foster creativity, problem-solving skills, and imagination.",
    ContactIcon1: ContactIcon1,
    ContactIcon2: ContactIcon2,
    ContactIcon3: ContactIcon3,
    ContactText1: "hello@littlelearners.com",
    ContactText2: "+91 91813 23 2309",
    ContactText3: "Somewhere in the World",
    HomeHeading: "Home",
    HomeItem1: "Features",
    HomeItem2: "Our Testimonials",
    HomeItem3: "FAQ",
    AboutHeading: "About Us",
    AboutItem1: "Our Mission",
    AboutItem2: "Our Vission",
    AboutItem3: "Awards and Recognitions",
    AboutItem4: "History",
    AboutItem5: "Teachers",
    Academicsheading: "Academics",
    AcademicsItem1: "Special Features",
    AcademicsItem2: "Gallery",
    Contactheading: "Contact Us",
    ContactItem1: "Information",
    ContactItem2: "Map & Direction",
    LinksItem1:"Terms of Service",
      LinksItem2:"Privacy Policy",
        LinksItem3:"Cookie Policy",
        LinksIcon1:LinksIcon1,
         LinksIcon2:LinksIcon2,
          LinksIcon3:LinksIcon3,
          copyrights:"Copyright © [2023] Little Learners Academy. All rights reserved."

  };


    const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); 

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="splash-screen">
        <img src="../public/assest/img/shape-14.png" alt="Logo" className="splash-logo" />
        <h1 className="splash-title">Little Learners </h1>
      </div>
    );
  }

  return (
    <>
      <Nav />
      <Home {...homeData} />
      <Benefits {...BenefitsData} />
      <Testimonials {...TestimonialsData} />
      <FAQ {...FAQData} />
      <Navigate {...NavigateData} />
      <Footer {...FooterData} />
    </>
  );
}

export default App;
