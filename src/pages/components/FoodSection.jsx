import "./FoodSection.css";
import krivetka from "../../../public/images/krivetka.svg";
import lasagna from "../../../public/images/lasagna.svg";
import pasta from "../../../public/images/pasta.svg";
import manti from "../../../public/images/manti.jpg";
import porcupine from "../../../public/images/porcupine.jpg";
import close__burger from "../../../public/icons/close__burger (3).svg"
import MarqueeImport from "react-fast-marquee";
import { useEffect, useState } from "react";
const Marquee = MarqueeImport.default;
export default function FoodSection(){
    const [modal,setModal]=useState(false);
    useEffect(()=> {
        if (modal) {
            document.body.style.overflow = "hidden";
        } else{
            document.body.style.overflow = "auto";
        }
        return()=> {document.body.style.overflow = "auto";
        };
    }, [modal]); 
    const data =[
        { images: krivetka, title: "Krivetka taom"},
        { images: lasagna, title: "Lasagna taom"},
        { images: pasta, title: "Pasta taom"},
        { images: manti, title: "Manti taom"},
        { images: porcupine, title: "Porcupine taom"},
    ];

    return(
        <>
        <section className="food mt-[50px] md:mt-[94px] xl:mt-[40px]">
            <div className="container food__container flex flex-col justify-center items-center gap-[40px] px-[24px] md:gap-[16px]">
                <h2 className="food__title w-full text-center font-medium text-[30px] leading-[32px] tracking-tighter[0%] text-[#343434] md:w-[563px] md:font-semibold md:text-[50px] md:leading-[66px]">
                    Bizda <span className="food__title-span text-[#FF9002]">1000</span> dan ortiq <span className="food__title-span text-[#FF9002]">retseblar</span> mujassam{" "}
                    </h2>
                    <p className="food__text text-center w-full font-normal text-[16px] leading-[100%] tracking-tighter-[0%] text-[#393939] md:text-[18px]">Har bir retsept o'rgatishda eng nozik detallarni
                         yodda tutib, sizni oshpazlikda yuqori natijalarga erishishga yordam 
                         beradi. Kursni tugatgach, siz taom tayyorlashda cheksiz 
                         imkoniyatlarga ega bo'lasiz!</p>
            </div>
            <Marquee speed={50}>
                <div className="food__div flex flex-row justify-center items-center mt-[38px]">
                    {data.map((item,index)=>(
                         <img 
                        className="food__image cursor-pointer w-[274px] h-[176px] rounded-[15px] mr-[20px] object-cover md:w-[282px] md:h-[181px] xl:h-[291px] xl:mr-[32px]" 
                        src={item.images} 
                        alt={item.title}
                        key={index} 
                        onClick={()=> setModal(item)}/>
                    ))}
                </div>
            </Marquee>
            <div onClick={()=>setModal(false)} className={`food__modal-box fixed bg-black/70 backdrop-blur-md top-0 left-0 w-full h-[100vh] flex justify-center items-center z-[1112] duration-300
                ${modal ? "visible opacity-100" : "collapse opacity-0"}
                `}>
                    <div className="food__mini-box relative rounded-lg shadow-lg max-x-[90%] max-h-[90%]">
                        <button onClick={()=>setModal(false)} className=" food__button absolute duration-500 top-[-24px] right-[-24px] md:right-[-15%] xl:right-[-40%] rounded-full w-[18px] h-[18px] md:w-[20px] md:h-[20px] lg:w-[25px] lg:h-[25px] cursor-pointer">
                            <img src={close__burger} alt="close__burger" />
                        </button>
                        <img 
                        className="food__image rounded-[15px] object-cover w-[354px] h-[206px] md:w-[454px] md:h-[306px] xl:w-[445px] xl:h-[291px]" 
                        src={modal.images} 
                        alt={modal.title} />
                        <p className="food__name absolute bg-black/70 bottom-0 text-[#FF9002] text-center w-full rounded-b-[15px] py-2.5 font-normal text-[16px] leading-[20px] md:py-4 md:text-[18px] md:leading-[22px] xl:py-3 xl:text-[24px] xl:leading-[36px]">
                            {modal.title}
                        </p>
                    </div>
                </div>
        </section>
        </>
    );
}