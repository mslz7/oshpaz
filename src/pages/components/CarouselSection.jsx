import "./CarouselSection.css";
import "swiper/css";
import first__image from "../../../public/images/first__image.jpg"
import second__image from "../../../public/images/second__image.jpg"
import third__image from "../../../public/images/third__image.jpg"
import { Swiper, SwiperSlide} from "swiper/react";
import { Autoplay } from "swiper/modules";
export default function CarouselSection (){
    const data = [ {
        image: first__image,
        titles: "Absullah Sheraliyev",
        text: "Main chef",
        description: "chef__image"
    }, {
        image: second__image,
        titles: "Absullah Sheraliyev",
        text: "Main chef",
        description: "chef__image"
    }, {
        image: third__image,
        titles: "Absullah Sheraliyev",
        text: "Main chef",
        description: "chef__image"
    },
 {
        image: first__image,
        titles: "Absullah Sheraliyev",
        text: "Main chef",
        description: "chef__image"
    }, {
        image: second__image,
        titles: "Absullah Sheraliyev",
        text: "Main chef",
        description: "chef__image"
    }, {
        image: third__image,
        titles: "Absullah Sheraliyev",
        text: "Main chef",
        description: "chef__image"
    }, 
{
        image: first__image,
        titles: "Absullah Sheraliyev",
        text: "Main chef",
        description: "chef__image"
    }, {
        image: second__image,
        titles: "Absullah Sheraliyev",
        text: "Main chef",
        description: "chef__image"
    }, {
        image: third__image,
        titles: "Absullah Sheraliyev",
        text: "Main chef",
        description: "chef__image"
    },];
    return(
<>
<section className="carousel mt-[56px] md:mt-[88px] ">
    <div className="container carousel__container flex flex-col justify-center items-center gap-[20px] px-6 md:px-[50px] md:gap-[28px]">
        <h2 className="carousel__title text-center font-medium text-[30px] leading-[32px] tracking-tighter-[0%] text-[#343434] md:text-[50px] md:leading-[66px] md:tracking-tighter-[0%]">
           Bizning <span className="carousel__title-span text-[#FF9002]">
                mahoratli </span> oshpazlarimiz
                </h2>
        <p className="carousel__text font-normal w-full text-center text-[16px] leading-[100%] tracking-tighter-[0%] text-[#393939] md:text-[18px]">Bizning mahoratli oshpazlarimiz har bir taomni  san'atga aylantiradi. Ularning tajribasi va ko'nikmalari, oshpazlik san'atining har bir nuqtasini mukammal darajada bilishga imkon beradi.</p>
    </div>
    <div className="carousel__main-swiper cursor-grab flex flex-row justify-center items-center mt-[40px] md:mt-[72px]">
        <Swiper 
        autoplay={{
            delay: 1500,
            disableOnInteraction: false,
        }}
        modules={[Autoplay]}
        loop={true}
        slidesPerView={"auto"}
        spaceBetween={45}
        centeredSlides={true}
        className="mySwiper"
        >
            {data.map((item, index)=>(
                <SwiperSlide className="carousel__cards relative" key={index}>
                    <img className="carousel__swiper-image w-full object-cover h-full rounded-[15px]" 
                    src={item.image}
                    alt={item.description} />
                    <div className="carousel__swiper-texts-box px-4 py-1 opacity-0 absolute flex flex-col justify-center items-center w-full left-0 bottom-0">
                        <h4 className="carousel__swiper-title text-[16px] leading-[20px] font-normal text-[#393939]">
                            {item.titles}
                        </h4>
                        <hr className="carousel__swiper-hr w-full h-[1px] bg-[#FF9002] my-2" />
                        <p className="carousel__swiper-text text-[#616161] font-normal text-[14px] leading-[17px]">
                            {item.text}
                        </p>
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    </div>
</section>
</>
    )
}