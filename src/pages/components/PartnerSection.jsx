import "./PartnerSection.css";
import MarqueeImport from "react-fast-marquee";
const Marquee = MarqueeImport.default;
import borjomi from "../../../public/icons/borjomi.png"
import chortoq__logo from "../../../public/icons/chortoq__logo.png"
import coca__cola from "../../../public/icons/coca__cola.png"
import Fanta from "../../../public/icons/Fanta.png"
export default function PartnerSection (){
    const data =[
        {
            title: "Coca-Cola",
            image: coca__cola,
        },
        {
            title: "Borjomi",
            image: borjomi,
        },
        {
            title: "Chortoq",
            image: chortoq__logo,
        },
        {
            title: "Fanta",
            image: Fanta,
        },
    ]
    return (
        <>
        <section className="partner mt-[80px] md:mt-[71px] xl:mt-[120px]">
            <div className="container partner__container flex flex-col justify-center items-center px-[24px] md:px-[50px]">
                <h2 className="partner__title font-medium text-[30px] leading-[32px] tracking-tighter[0%] text-[#343434] md:font-semibold md:text-[50px] md:leading-[66px] md:tracking-tighter[0%] xl:text-[56px] xl:leading-[69px]">
                    Bizning {""}
                    <span className="partner__title-span text-[#FF9002]">hamkorlar</span>
                    </h2>
            </div>
            <hr className="partner__hr w-full border-0 outline-0 bg-[#D9D9D9] h-[2px] mt-[28px] mb-[41px] md:mt-[36px] md:mb-[60px]" />
            <Marquee speed={50}>
                <div className="flex flex-row justify-center items-center ">
                    {data.map((item, index)=>(
                    <img className="partner__image w-[120px] md:w-[160px] lg:w-[180px] mr-[50px] md:mr-[100px] xl:w-64 xl:mr-[160px]" src={item.image} alt={item.title} key={index} />
                ))}
                </div>
            </Marquee>
        </section>
        </>
    )
}