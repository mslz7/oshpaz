import "./FooterNavbar.css";
export default function FooterNavbar() {
    const data = [
        {
            link : "998712667800",
            title: "+99871 266 77 78",
             titleSecond:"Dushanba-juma:",
        },
         {
            link : "998712667778",
            title: "+99871 266 77 78",
            titleSecond:"09:00 dan 18:00 gacha",
        },
         {
            link : "998712667800",
            title: "+99871 266 77 78",
            titleSecond:"Tushlik: 13:00 - 14:00",
        },

    ];
    return (
        <>
        <div className="FooterNavbar__div w-full flex flex-col justify-center items-center gap-[44px] mt-[40px] md:mt-[60px] lg:mt-[0px] lg:gap-[50px] xl:flex xl:flex-row xl:justify-evenly xl:items-start">
            <div className="FooterNavbar__box flex flex-col justify-center items-center gap-[15px] md:gap-[28px] md:items-start xl:gap-[10px]">
                <h6 className="FooterNavbar__div-title font-medium text-[20px] leading-[24px] tracking-tighter[0%] text-[#FF9002] md:text-[24px] md:leading-[24px]">Telefon-raqam</h6>
            {data.map((item,index)=>(
                <a className="FooterNavbar__link font-medium text-[14px] leading-[33px] tracking-tighter[0%] text-white md:text-[16px] md:leading-[33px] xl:hover:text-[#FF9002] xl:duration-300" key={index} href={`tel:+${item.link}`}>{item.title}</a>
            ))}
            </div>
             <div className="FooterNavbar__box flex flex-col justify-center items-center gap-[15px] md:gap-[28px] md:items-start xl:gap-[10px]">
                <h6 className="FooterNavbar__div-title font-medium text-[20px] leading-[24px] tracking-tighter[0%] text-[#FF9002] md:text-[24px] md:leading-[24px]">Ish-vaqti</h6>
            {data.map((item,index)=>(
                    <p className="FooterNavbar__link font-medium text-[14px] leading-[33px] tracking-tighter[0%] text-white md:text-[16px] md:leading-[33px] xl:hover:text-[#FF9002] xl:duration-300" key={index}>
                         {item.titleSecond}
                    </p>
            ))}
            </div>
        </div>
        </>
    )
}