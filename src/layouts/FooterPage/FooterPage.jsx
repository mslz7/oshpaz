import "./FooterPage.css"
import FooterLogo from "./components/FooterLogo";
import FooterNavbar from "./components/FooterNavbar";
import FooterAddress from "./components/FooterAddress";
export default function FooterPage(){
    return(
        <>
        <footer className="footer bg-[#393939] mt-[40px]">
            <div className="footer__container 
  max-w-[1200px] mx-auto 
  flex flex-col items-center gap-[40px]
  px-[24px] pt-[75px] pb-[20px]
  md:flex-row md:justify-between md:items-start xl:pt-[98px] xl:pb-[32px]">

                <FooterLogo/>
                <FooterNavbar/>
                <FooterAddress/>

            </div>
        </footer>
        </>
    )
}