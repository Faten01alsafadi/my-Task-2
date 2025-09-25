import NavBottom from "./NavBottom"
import NavTop from "./NavTop"
const myText = "Admission is Open, Grab your seat now";
const logo ="/assest/img/Logo.png"

function Nav() {
  return (
    <div>
      <NavTop text={myText}/>
      <NavBottom logo={logo}/>
    </div>
  )
}

export default Nav
