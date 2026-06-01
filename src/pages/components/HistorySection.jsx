import "./HistorySection.css"
import history__image from "/public/images/history__first-image.jpg"
import history__image2 from "/public/images/history__second-image.jpg"
export default function HistorySection(){
    return(
        <section className="history mt-[89px] xl:mt-[107px] overflow-x-hidden">
            <div className="container history__container flex flex-col items-center px-6">
                <h2 className="history__title text-center font-medium text-[30px] leading-[32px] text-[#FF9002] mb-[15px] md:text-[55px] md:leading-[69px] md:mb-[33px] xl:mb-[24px]">
                    Tarix
                </h2>
                <p className="history__text text-center font-normal text-[16px] leading-[20px] text-[#393939] mb-[69px] md:text-[18px] md:leading-[24px] md:w-[561px] md:mb-[84px] xl:w-[567px]">
                    O'zbek milliy taomlari uzoq asrlik tarixga ega bo'lib, ularning har biri 
                    o'ziga xos an'analar va madaniyatni o'zida aks ettiradi
                </p>
                <div className="history__top-box flex flex-col items-center gap-[58px] md:mb-[93px] lg:flex-row lg:justify-between lg:items-start lg:w-full">
                    <div className="history__text-box flex flex-col gap-[31px] lg:w-[500px] xl:gap-[32px]">
                        <h4 className="history__titles text-center text-[28px] leading-[32px] text-[#393939] md:text-[30px] md:leading-[39px] md:font-semibold lg:text-left xl:w-[596px] xl:text-[48px] xl:leading-[69px]">
                            Uzbek milliy taomlari dunyoga tanitish!
                        </h4>
                        <p className="history__texts text-center text-[16px] leading-[20px] text-[#393939] lg:text-left lg:w-[407px] xl:text-[24px] xl:w-[520px] xl:leading-[100%]">
                           O‘zbek milliy taomlari, urf-odatlari, ovqatlanish madaniyati va 
                           milliy taomlarini xalqaro miqyosda targ‘ib qilish va ommalashtirish,
                            jahon andozalari darajasidagi oshpazlar tayyorlash, umumiy ovqatlanish 
                            tashkilotlarini rivojlantirish bo‘yicha jamoatchilik tashabbuslarini 
                            qo‘llab-quvvatlash, ularda xalqaro xizmat ko‘rsatish standartlarini joriy etish, 
                            umumiy ovqatlanish tizimini rivojlantirish zamonaviy talablarga mos soha. Oshpazlar,
                             qandolatchilar, ofitsiantlar va boshqa mutaxassislarning kasbiy saviyasini oshirish
                              tizimini tashkil etish maqsadida Vazirlar Mahkamasi qarori qabul qilindi:
                        </p>
                    </div>
                    <img 
                        className="history__images w-[285px] h-[355px] rounded-[25px] md:w-[367px] md:h-[452px] xl:w-[611px] xl:h-[755px]" 
                        src={history__image} 
                        alt="image" 
                    />
                </div>
                <hr className="history__hr w-full h-[2px] bg-[#FF9002] border-0 my-[50px] md:hidden"/>
                <div className="history__bottom-box flex flex-col items-center gap-[58px] lg:flex-row lg:justify-between lg:w-full">
                    <img 
                        className="history__second-images w-[285px] h-[355px] rounded-[25px] md:w-[367px] md:h-[452px] xl:w-[611px] xl:h-[755px]" 
                        src={history__image2} 
                        alt="image" 
                    />
                    <div className="history__text-box flex flex-col gap-[31px] lg:w-[500px]">
                        <h4 className="history__titles text-center text-[28px] leading-[32px] text-[#393939] md:text-[30px] md:leading-[39px] md:font-semibold lg:text-left xl:text-[48px] xl:leading-[69px]">
                            Eng yangi va lazzati ovqat retseptlari
                        </h4>
                        <p className="history__texts text-center text-[16px] leading-[20px] text-[#393939] lg:text-left xl:leading-[100%]">
                            Bizning retseptlar koplab oshpazlar tomonidan tasdirlangan bolib 
                            har biri engTaonlarni o’z retseptidagidek qilsangiz siz tamning 
                            idial darajasiga yetqazasiz ammo taomlar retseptiga shimcha narsalarni 
                            qo’shishingizham bo’lado kamida 3 mishlen yulduzidan ortiqdir
                        </p>
                    </div>
                </div>

            </div>
        </section>
    )
}
