import { useState } from "react";
import styles from "./NavBottom.module.css"

function NavBottom({logo}) {
   const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav>
     
      <div className={styles.topBar}>
        <div className={styles.logoContainer}>
        <img src={logo} alt="" />
      </div>
      <div className={styles.menuButtonContainer}>
         <button onClick={() => setMenuOpen((priv) => !priv)} className={styles.menuOpenBtn}>
        ☰
      </button>
      </div>
      </div>
      <ul className={`${styles.navLinks} ${menuOpen ? styles.showMenu : ""}`}>
        <li className={styles.firstItem} ><a href="#">Home</a></li>
        <li><a href="">About Us</a></li>
        <li><a href="">Academics</a></li>
        <li><a href="">Admissions</a></li>
        <li><a href="">Student Life</a></li>
        <li className={styles.lastItem}><a href="">Contact</a></li>
      </ul>
     
    </nav>
  );
}

export default NavBottom;
