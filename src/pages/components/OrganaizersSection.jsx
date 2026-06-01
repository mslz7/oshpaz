import "./OrganaizersSection.css"
import chef from "../../../public/icons/chef.svg"
import icuca from "../../../public/icons/icuca.svg"
import noroot from "../../../public/icons/noroot.svg"
export default function OrganaizersSection(){
    const images = [ 
        {
            image: chef,
            title: "chef",
    },
    {
        image: icuca,
            title: "icuca",
    },
    {
        image: noroot,
        title: "noroot",
    }
    ]
    return(
        <>
        <section className="organaizers w-full mt-[73px]  md:mt-[88px] ">
            <div className=" container organaizers__container w-full flex flex-col justify-center items-center gap-[30px] px-6 md:gap-[72px] md:px-[50px]">
                <h2 className="organaizers__title font-medium text-center text-[30px] leading-[32px] tracking-tighter[0%] text-[#343434] md:text-[50px] md:leading-[66px]">Tashkilotchilar</h2>
                <div className="organaizers__box-images w-full flex justify-center items-start gap-[25px] md:justify-between md:gap-0 xl:w-fit xl:gap-[200px]">
                    {images.map((item,index)=>(
                        <img key={index} className="organaizers__image transition-all duration-500 cursor-pointer active:opacity-50 duration-100 w-[100px] h-[100px] md:w-[200px] md:h-[200px] xl:grayscale-100 xl:hover:grayscale-0" src={item.image}/>
                    )
                    )}
                </div>
            </div>
        </section>
        </>
    )
}