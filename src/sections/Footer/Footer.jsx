import styles from "./Footer.module.css";
function Footer(props) {
  return (
    <footer>
      <div className={styles.information}>
        <div className={styles.leftCol}>
          <div className={styles.footerLogoContainer}>
            <img src={props.FooterLogo} alt="" />
          </div>
          <p>{props.FooterText}</p>
          <div className={styles.footerContacts}>
            <div className={styles.footerContact}>
              <div className={styles.contactImgContainer}>
                <img src={props.ContactIcon1} alt="" />
              </div>
              <a href=""><span>{props.ContactText1}</span></a>
            </div>
            <div className={styles.footerContact}>
              <div className={styles.contactImgContainer}>
                <img src={props.ContactIcon2} alt="" />
              </div>
              <a href=""><span>{props.ContactText2}</span></a>
            </div>
            <div className={styles.footerContact}>
              <div className={styles.contactImgContainer}>
                <img src={props.ContactIcon3} alt="" />
              </div>
              <a href=""><span>{props.ContactText3}</span></a>
            </div>
          </div>
        </div>

        <div className={styles.rightCol}>
          <div className={styles.footerCol}>
            <h5>{props.HomeHeading}</h5>
            <h6><a href="">{props.HomeItem1} </a></h6>
            <h6><a href="">{props.HomeItem2}</a> </h6>
            <h6><a href="">{props.HomeItem3}</a> </h6>
          </div>
          <div className={styles.footerCol}>
            <h5>{props.AboutHeading} </h5>
            <h6><a href="">{props.AboutItem1}</a> </h6>
            <h6><a href="">{props.AboutItem2} </a></h6>
            <h6><a href="">{props.AboutItem3}</a> </h6>
            <h6><a href="">{props.AboutItem4}</a> </h6>
          </div>
          <div className={styles.footerCol}>
            <h5>{props.Academicsheading} </h5>
            <h6><a href="">{props.AcademicsItem1} </a></h6>
            <h6><a href="">{props.AcademicsItem2}</a> </h6>
          </div>
          <div className={styles.footerCol}>
            <h5>{props.Contactheading} </h5>
            <h6><a href="">{props.ContactItem1} </a></h6>
            <h6><a href="">{props.ContactItem2}</a> </h6>
          </div>
        </div>
      </div>
      <div className={styles.footerLinks}>
        <div className={styles.leftCol}>
          <p><a href="">{props.LinksItem1} </a></p>
          <p className={styles.middlePargraph}><a href="">{props.LinksItem2}</a></p>
          <p><a href="">{props.LinksItem3}</a> </p>
        </div>
        <div className={styles.rightCol}>
          <div className={styles.footerLinksImgContainer}>
            <a href=""><img src={props.LinksIcon1} alt="" /></a>
          </div>
          <div className={styles.footerLinksImgContainer}>
            <a href=""><img src={props.LinksIcon2} alt="" /></a>
          </div>
          <div className={styles.footerLinksImgContainer}>
            <a href=""><img src={props.LinksIcon3} alt="" /></a>
          </div>
        </div>
      </div>
      <div className={styles.copyrights}>
        <p>{props.copyrights}</p>
      </div>
    </footer>
  );
}

export default Footer;
