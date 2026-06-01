import "./HeaderLogo.css"
import logoMb from "../../../../public/icons/logo__mb-image.svg"
export default function HeaderLogo(){
   return (
    <>
     <a className="header__logo-link" href="">
        <img className="header__logo-image w-17.75 h-12 md:w-24.75 md:h-18.75 xl:w-30.75 xl:h-23" src={logoMb} alt="logo" />
        </a>
    </>
   )
 }