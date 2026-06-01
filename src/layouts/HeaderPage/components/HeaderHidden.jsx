import "./HeaderHidden.css";
import light__logo from "../../../../public/icons/light__logo.svg"
import close__burger from "../../../../public/icons/close__burger (3).svg"
import { useTranslation } from "react-i18next";
export default function HeaderHidden({isOpen,closeBurger}){
    const {t}=useTranslation();
    const links =[
    {
    id:1,
    titles: t("header.nav.home"),
   },
   {
    id:2,
    titles: t("header.nav.recipes"),
   },
   {
    id:3,
    titles: t("header.nav.courses"),
   },
   {
    id:4,
    titles: t("header.nav.chefs"),
   },
   {
    id:5,
    titles: t("header.nav.history"),
   },
   {
    id:6,
    titles: t("header.nav.members"),
   },
   {
    id:7,
    titles: t("header.nav.leaders"),
   },
   {
    id:8,
    titles: t("header.nav.address"),
   },]
    return (
        <>
        <div
  className={`headerHidden z-1111 flex flex-col justify-between items-center h-dvh fixed top-0 duration-500 w-full px-6 py-4 pb-12 md:px-12.5 ${
    isOpen ? "visible translate-x-[0%] opacity-100" : "opacity-0 collapse translate-x-full"
  }`}
>
            <div className="headerHidden__top-box w-full flex flex-row justify-between items-center">
                <a className="header__logo-link" href="#">
                    <img className="header__logo-image w-17.75 h-12 md:w-24.75 md:h-18.75 xl:w-30.75 xl:h-23" src={light__logo} alt="light__logo" />
                    </a>
                    <button className="headerHidden__close-button">
                        <img onClick={closeBurger} className="headerHidden__close-button-icon w-6 h-6" src={close__burger} alt="close__burger" />
                        </button>
            </div>
            <ul className="headerHidden__list flex flex-col justify-center items-center gap-10">
                {links.map((link,index)=>(
                     <li className="headerHidden__lists" key={index}>
                    <a
                    onClick={closeBurger} 
                    className="headerHidden__links font-medium text-[18px] leading-6 tracking-tighter-[0%] text-white active:text-[#393939]" href={link.i}>{link.titles}
                        </a>
                        </li>   
                )
                )}
            </ul>
             <a
             onClick={closeBurger} 
             className="headerHidden__tel-link font-medium text-[18px] leading-6 tracking-tighter-[0%] text-white active:text-[#393939]" href="tel:+998770171717">+998 77 017 17 17</a>
        </div>
        </>
    )
}