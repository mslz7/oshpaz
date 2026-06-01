import "./HeroSection.css";
import { useTranslation } from "react-i18next";
export default function HeroSection() {
  const { t } =useTranslation();
  return (
    <section className="hero mt-[80px] md:mt-[106px] xl:mt-[140px]">
      <div className="container hero__container flex flex-col justify-center items-center md:items-start pt-[50.75px] pb-[142.7px] px-6 md:pt-[200px] md:pb-[200px] ">

        <h2 className="hero__title text-center md:text-left font-semibold text-[40px] leading-[46px] text-white mb-5 md:w-[498px] md:text-[50px] md:leading-[66px] md:text-[#343434] md:mb-10 xl:text-[64px] xl:leading-[69px] xl:w-[690px] xl:mb-[27px]">
          {t("hero.hero-title")}{" "}
          <span className="hero__span-title text-[#FF9002]">
            {t("hero.hero-title2")} 
          </span>{" "}
          {t("hero.hero-title3")}
          <span className="hero__span-title text-[#FF9002]">
           {" "}
            {t("hero.hero-title4")}
          </span>
        </h2>

        <p className="hero__text w-full text-center md:text-left font-normal text-[16px] leading-6 text-white mb-20 md:text-[#343434] md:w-[498px] md:text-[18px] md:leading-[24px] md:mb-6 lg-text-start xl:w-[679px] xl:mb-[41px]">
         {t("hero.hero-text")}
        </p>

        <button className="hero__button active:opacity-50 cursor-pointer rounded-[5px] py-2 px-4 font-semibold text-[16px] leading-6 text-white md:px-7 md:py-3 xl:rounded-[15px]">
          {t("hero.hero-button")}
        </button>

      </div>
    </section>
  );
}
