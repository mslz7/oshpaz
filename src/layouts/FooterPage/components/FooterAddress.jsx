import "./FooterAddress.css"
import telegram from "../../../../public/icons/telegram.svg"
import instagram from "../../../../public/icons/instagram.svg"
import facebook from "../../../../public/icons/facebook.svg"
import gmail from "../../../../public/icons/gmail.svg"
export default function FooterAddress() {
    const icons =[
        {
            text: "Telegram",
            link: "https://web.telegram.org",
            image: telegram,
        },
        {
            text: "Instagram",
            link: "https://www.instagram.com/",
            image: instagram,
        },
        {
            text: "Facebook",
            link: "https://www.facebook.com/",
            image: facebook,
        },
        {
            text: "Gmail",
            link: "mailto:exmple@gmail.com",
            image: gmail ,
        }
    ]
    return(
        <>
        <div className="footerAddress__div flex flex-col justify-center items-center gap-[24px] mt-[44px] md:gap-[28px] lg:mt-[0px] lg:items-end">
            <h6 className="footerAddress__title text-end font-medium text-[20px] leading-[24px] tracking-tighter[0%] text-[#FF9002] md:text-[24px] md:leading-[24px]">
                Manzil-va biz bilan bog’lanish</h6>
            <p className="footerAddress__text text-center font-medium text-[14px] leading-[33px] tracking-tighter[0%] text-white md:text-[16px] md:leading-[33px] lg:w-[265px] lg:text-end xl:w-[250px]">
                Toshkent, Mirzo Ulug‘bek, Kucha. Oltintepa, 
                354-uy.</p>
            <div className="w-full flex flex-row justify-center items-center gap-[35px] md:gap-[30px] lg:w-max">
                     {icons.map((item,index)=>(
            <a className="footerAddress__link" href={item.link} key={index}>
                <img className="footerAddress__img w-[39px] h-[39px] object-contain active:opacity-50 xl:hover:translate-x-[4px] xl:hover:translate-y-[-4px] xl:duration-500" src={item.image} alt={item.text} />
            </a>
        ))}
            </div>
        </div>
        </>
    )   
}