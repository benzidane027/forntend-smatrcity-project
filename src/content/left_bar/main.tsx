import { useEffect, useState } from "react";
import '../../global/styles/globalstyle.css'
import { FaTable,FaUser,FaLightbulb,FaObjectGroup ,FaLocationArrow,FaCopyright ,FaStar,FaDoorOpen} from 'react-icons/fa';
import {router} from "../main_content/main"
const LeftBar: React.FC = () => {
    const apiUrl = import.meta.env.VITE_API_HOST;
    const[listmenu,setListmenu]=useState([false,false,false,false,false])
    const clickAction=(nav_to: string)=>router.navigate(nav_to)
    return (
        <div className="LeftBar">
                <h1>Wilaya de Mostaganem</h1>
                <div className="Menubox">
                    <div className={listmenu[0]==false?"btn-box":"btn-box-clicked"} onClick = {()=>clickAction("/dashboard")}><FaTable/><div className="space"></div><p>Tableau de bord</p></div>
                    <div className={listmenu[1]==false?"btn-box":"btn-box-clicked"} onClick = {()=>clickAction("/admin")}><FaUser/><div className="space"></div><p>Administrateur</p></div>
                    <div className={listmenu[2]==false?"btn-box":"btn-box-clicked"} onClick = {()=>clickAction("/solutions")}><FaLightbulb/><div className="space"></div><p>Solutions</p></div>
                    <div className={listmenu[3]==false?"btn-box":"btn-box-clicked"} onClick = {()=>clickAction("/resource")}><FaObjectGroup/><div className="space"></div><p>Resources</p></div>
                    <div className={listmenu[4]==false?"btn-box":"btn-box-clicked"} onClick = {()=>clickAction("/location")}><FaLocationArrow/><div className="space"></div><p>Localisation</p></div>
                </div>
                <div className="footer">
                   <div className="btn"><FaDoorOpen/><div className="space"></div><p>Logout</p></div>
                   <div className="logo"><FaStar/><p>neocity</p></div>
                   <div className="copyright"><FaCopyright/><p>2024 NEOCITY</p></div>
                </div>
        </div> 
    );
  };
export default LeftBar;