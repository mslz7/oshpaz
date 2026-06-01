import "./CoursesSection.css"
import AOS from "aos";
import "aos/dist/aos.css";
import img__mb from "../../../public/images/courses__mb-image.png"
import img__tb from "../../../public/images/courses__tb-image.png"
import courses__first from "../../../public/icons/courses__first-image.svg"
import courses__second from "../../../public/icons/courses__second-image.svg"
import courses__third from "../../../public/icons/courses__third-image.svg"
import { useEffect } from "react";
export default function CoursesSection(){
   useEffect(() => {
  AOS.init({
    duration: 800,
    once: true,
  });
  AOS.refresh();
}, []);

    const data = [
        {
            img: courses__first,
            title: "Qandolatchilik",
            text: "Mahalliy shakarpazlik mahsulotlari, mahalliy shirinliklar, qandqurslar tayyorlanadigan sohasi. Sharq mamlakatlarida qadimdan rivoj topib, ayniqsa, oʻrta asrlarda keng tarqalgan",
        },
        {
            img: courses__second,
            title: "Oshpaz kurslari",
            text: "Oshpaz retseptlar boʻyicha turli xil taomlarni birinchi  taomlar shirinliklar sovuq va issiq ishtahalar shuningdek uchinchi taomlar ichimlikla tayyorlaydi va pishirilgan ovqatni qanday tartibga solishni biladi.",
        },
        {
            img: courses__third,
            title: "Milly taomlari",
            text: "O‘zbek oshxonasi Markaziy Osiyodagi eng rang-barang taomlardan biridir. Bu yerda haqiqiy gurmeler va sharqona mehmondo'stlikni biluvchilar uchun taomlar tayyorlanadi.",
        },
    ];
    return(
        <>
        <section className="courses mt-[60px] md:mt-[88px] xl:mt-[107px]">
            <div className="container courses__container flex flex-col justify-center items-center px-6 ">
                <div className="courses__box xl:rounded-[42px] xl:py-[40px] xl:px-[100px]">
                <div data-aos="fade-down" className="courses__top-box mb-10  flex flex-col justify-center items-center gap-5 md:gap-[27px] xl:mb-[47px]">
                     <h2 className="courses__title text-center font-medium text-[30px] leading-[32px] tracking-tighter-[0%] text-[#FF9002] md:text-[50px] md:leading-[66px]">
                        Kurslarimiz</h2>
                     <p className="courses__text text-center w-full font-normal text-[16px] leading-[100%] tracking-tighter[100%] text-[#393939] md:text-[18px] md:leading-[24px]">
                        Oshpazlikni sevuvchilar uchun ideal kurslar! Quyidagi sohalarda o'z 
                        bilim va ko'nikmalaringizni oshirib professional hodim bo'lib 
                        yetishishingizga tilakdoshmiz.</p>   
                </div>
               <div className="courses__bottom-box flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
                    <div className="courses__left-box flex flex-col justify-center items-center gap-8 md:w-full md:gap-[24px]">
                        {data.map((item, index)=>(
                            <div className="courses__left-mini-box bg-white w-full max-w-[327px] h-[286px] py-[21px] px-[22px] flex flex-col justify-center items-center md:w-full md:max-w-none md:flex md:flex-row md:justify-between md:items-center md:h-auto md:px-[28px] md:py-[24px] lg:items-center xl:w-[620px]"  key={index}>
                            <img className="courses__images" src={item.img} alt="icons" />
                            <div className="courses__left-mini-boxes flex flex-col justify-center items-center md:items-start xl:items-center">
                                <h4 className="courses__titles text-center font-normal text-[30px] leading-[100%] tracking-tighter[0%] text-[#393939] mb-[16px] md:text-start md:w-full ">{item.title}</h4>
                                <p className="courses__texts text-center w-full font-normal text-[16px] leading-[20px] tracking-tighter-[0%] text-[#393939] md:text-start md:w-[500px] lg:w-[330px] xl:w-[467px]">{item.text}</p>
                            </div>
                        </div>
                        )
                        )}
                    </div>
                    <img
  className="courses__right-image hidden lg:block lg:object-cover lg:w-[460px] lg:h-[730px] xl:hidden"
  src={img__mb}
  alt=""
/>

<img
  className="courses__right-image hidden xl:block xl:w-[635.9px] xl:h-[570px]"
  src={img__tb}
  alt=""
/>
                </div>
                </div>
            </div>
        </section>
        </>
    )
}