import "./HeaderNavbar.css";
import { useTranslation } from "react-i18next";
export default function HeaderNavbar(){
    const { t } = useTranslation();
   const links =[
    {
    id:1,
    titles: t("header.nav.home"),
   },
   {
    id:2,
    titles: t("header.nav.recipes"),
   },
   {
    id:3,
    titles: t("header.nav.courses"),
   },
   {
    id:4,
    titles: t("header.nav.chefs"),
   },
   {
    id:5,
    titles: t("header.nav.history"),
   },
   {
    id:6,
    titles: t("header.nav.members"),
   },
   {
    id:7,
    titles: t("header.nav.leaders"),
   },
   {
    id:8,
    titles: t("header.nav.address"),
   },]
    return (
        <>
        <ul className="headerNavbar__list hidden xl:flex xl:flex-row xl:justify-center xl:items-center xl:gap-8">
            {links.map((link, index)=>(
                <li className="headerNavbar__lists" key={index}>
                    <a className="headerNavbar__links link link--thebe text-[#393939] active:text-[#FF9002]  xl:hover:text-[#FF9002] xl:duration-500 xl:text-[16px] xl:leading-6 xl:tracking-[0%] xl:font-bold" href={link.id}>{link.titles}</a>
                </li>
            ))}
        </ul>
        </>
    )
}