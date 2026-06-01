import "./HeaderPage.css";
import  HeaderLogo from "./components/HeaderLogo";
import HeaderNavbar from "./components/HeaderNavbar";
import  HeaderLanguage from "./components/HeaderLanguage";
import HeaderHidden from "./components/HeaderHidden";
import { useEffect, useState } from "react";
export default function HeaderPage(){
    const [menuBurger,setMenuBurger]= useState(false);
    const [isScroll, setIsScroll] = useState(false);
    useEffect(() =>{
        function handScroll() {
            const scrolled = window.scrollY > 10;
            setIsScroll(prev => (prev !== scrolled ? scrolled : prev));
        }
        window.addEventListener("scroll", handScroll);
        return () => {
            window.removeEventListener("scroll", handScroll);
        };
    }, [])
    function openBurger() {
        setMenuBurger(true)
        document.body.style.overflowY="hidden";
    }
    function closeBurger() {
        setMenuBurger(false)
        document.body.style.overflowY="auto";
    }
    return(
        <>
        <header className={`header bg-white w-full z-[1111] fixed top-0 duration-500
          ${isScroll ? "shadow-[#FF9002] shadow-md": "shadow-none"} `
            }>
            <div className="container header__container flex flex-row justify-between items-center px-6 py-4 md:px-12.5 xl:py-6 ">
             <HeaderLogo/>
             <HeaderNavbar/>
             <HeaderLanguage openBurger={openBurger}/>
            </div>
            <HeaderHidden isOpen={menuBurger} closeBurger={closeBurger}/>
        </header>
        </>
    )
}