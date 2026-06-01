import "./FooterLogo.css";
import orange__logo from "../../../../public/icons/orange__logo.svg"
export default function FooterLogo() {
    return(
        <>
        <a className="footerLogo__link" href="">
            <img className="footerLogo__img w-[123px] h-[92px]" src={orange__logo} alt="" />
        </a>
        </>
    )
}