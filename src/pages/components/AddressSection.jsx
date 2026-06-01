import "./AddressSection.css";
import cheifs from "../../../public/images/cheifs.jpg"
export default function AddressSection() {
    return(
        <>
        <section className="address mt-[56px] md:mt-[74px] xl:mt-[116px]">
            <div className="container address__container flex flex-col justify-center items-center gap-[29px] px-6 md:gap-[40px] md:px-[50px] xl:gap-[70px]">
                <div className="address__top-box flex flex-col justify-center items-center gap-[31px] md:gap-[24px] xl:gap-[25px]">
                    <h2 className="address__title font-medium text-[30px] leading-[32px] tracking-tighter-[0%] text-[#FF9002] md:font-semibold md:text-[50px] md:leading-[66px] xl:text-[56px] xl:leading-[69px]">Bizning 
                        <span className="address__title-span text-[#393939]">manzil</span>
                        </h2>
                        <p className="address__text font-normal text-center text-[16px] leading-[100%] tracking-tighter-[0%] text-[#393939] md:text-[18px] md:w-[561px] xl:text-[24px] xl:leading-[100%]">O'zbekiston Raspublikasi, Toshkent shahar, Mirzo Ulug'bek tumani, Oltintepa, 354-uy</p>
                </div>
                <div className="address__bottom-box w-full lg:flex lg:flex-row lg:justify-center lg:items-start">
                    <img className="address__image hidden lg:block lg:w-[352px] lg:h-[447px] xl:w-[620px] xl:h-[583px]" src={cheifs} alt="image" />
<iframe className="address__map w-full h-[305px] md:h-[447px] xl:h-[583px]" 
src="https://yandex.uz/map-widget/v1/?ll=69.287367%2C41.348686&mode=search&oid=85019542342&ol=biz&z=17.82"
 allowFullScreen={true} 
 >
</iframe> 
                </div>
            </div>
        </section>
        </>
    )
}