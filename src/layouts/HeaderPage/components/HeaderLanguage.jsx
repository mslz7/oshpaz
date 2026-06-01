import globus__icon from "../../../../public/icons/globus__icon.svg"
import open__burger from "../../../../public/icons/open__burger (2).svg"
import uz__flag from "../../../../public/icons/uz__flag.png"
import ru__flag from "../../../../public/icons/ru__flag.png"
import en__flag from "../../../../public/icons/en__flag.png"
import "./HeaderLanguage.css"
import { useState } from "react"
import { useTranslation } from "react-i18next"
export default function HeaderLanguage({openBurger}){
    const { i18n } = useTranslation()
    const [visible, setVisible] = useState(false);
    const changeLanguage = (language)=> {
        i18n.changeLanguage(language);
        setVisible(false)
    };
    return (
        <>
        <div className="flex flex-row justify-center gap-4 relative">
            <a className="hidden" href="tel:+998770171717">+998 77 017 17 17</a>
            <button onClick={()=>setVisible(!visible)}>
                <img className="w-6 h-6 md:w-8 md:h-8" src= {globus__icon} alt="globus__icon" />
                </button>
                <button>
                    <img onClick={openBurger} className="w-6 h-6 xl:hidden" src={open__burger} alt="close__burger" />
                    </button>
                    <ul className={`absolute bg-white duration-500 w-[97px] flex flex-col justify-center items-center gap-[10px] right-[45px] top-[55px] rounded-[8px] py-[12px] h-[116px] px-[20px] md:top-[58px] md:right-[45px] lg:right-0
                    ${visible ? "visible opacity-100" : "collapse opacity-0"}
                        `}>
                        <li className="headerLanguage__lists flex flex-row justify-center items-center gap-[8px]">
                            <button onClick={()=>changeLanguage("uz")}
                                className={`headerLanguage__text font-medium text-[18px] text-[#838383] leading-[24px] cursor-pointer flex flex-row  justify-center items-center gap-[6px] ${i18n.language === "uz" ? "text-[#D6AB5C]" : "text-[#838383]"}`}>
                                Uzb
                                <img className="w-[20px] h-[20px]" src={uz__flag} alt="uz__flag" />
                                </button>
                                </li>
                                 <li className="headerLanguage__lists flex flex-row justify-center items-center gap-[8px]">
                            <button onClick={()=>changeLanguage("ru")}
                                className={`headerLanguage__text font-medium text-[18px] text-[#838383] leading-[24px] cursor-pointer flex flex-row  justify-center items-center gap-[6px] ${i18n.language === "ru" ? "text-[#D6AB5C]" : "text-[#838383]"}`}>
                                Rus
                                <img className="w-[20px] h-[20px]" src={ru__flag} alt="ru__flag" />
                                </button>
                                </li>
                                 <li className="headerLanguage__lists flex flex-row justify-center items-center gap-[8px]">
                            <button onClick={()=>changeLanguage("en")}
                                className={`headerLanguage__text font-medium text-[18px] text-[#838383] leading-[24px] cursor-pointer flex flex-row  justify-center items-center gap-[6px] ${i18n.language === "en" ? "text-[#D6AB5C]" : "text-[#838383]"}`}>
                                Eng
                                <img className="w-[20px] h-[20px]" src={en__flag} alt="en__flag" />
                                </button>
                                </li>
                    </ul>
        </div>
        </>
    )
}   