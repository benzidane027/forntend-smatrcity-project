import { useEffect, useState } from "react";
import '../../global/styles/globalstyle.css'
import { FaTable,FaUser,FaLightbulb,FaObjectGroup ,FaLocationArrow,FaCopyright ,FaStar,FaDoorOpen} from 'react-icons/fa';
import {router} from "../main_content/main"
import neocity from "../../assets/neocity.svg"
const LeftBar: React.FC = () => {
    const apiUrl = import.meta.env.VITE_API_HOST;
    const[listmenu,setListmenu]=useState([false,false,false,false,false])
    const clickAction=(nav_to: string,_x:number)=>{
     
            const list=[false,false,false,false,false]
            for (let i=0;i<list.length;i++){
                if (i==_x){
                    list[i]=true
                }
            }
            setListmenu(list) 
        
        router.navigate(nav_to)}
    return (
        <div className="LeftBar">
                <h1>Wilaya de Mostaganem</h1>
                <div className="Menubox">
                    <div className={listmenu[0]==false?"btn-box-perso-fodil":"btn-box-clicked-fodil"} onClick = {()=>clickAction("/dashboard",0)}><FaTable/><div className="space"></div><p>Tableau de bord</p></div>
                    <div className={listmenu[1]==false?"btn-box-perso-fodil":"btn-box-clicked-fodil"} onClick = {()=>clickAction("/admin",1)}><FaUser/><div className="space"></div><p>Administrateur</p></div>
                    <div className={listmenu[2]==false?"btn-box-perso-fodil":"btn-box-clicked-fodil"} onClick = {()=>clickAction("/solutions",2)}><FaLightbulb/><div className="space"></div><p>Solutions</p></div>
                    <div className={listmenu[3]==false?"btn-box-perso-fodil":"btn-box-clicked-fodil"} onClick = {()=>clickAction("/resource",3)}><FaObjectGroup/><div className="space"></div><p>Resources</p></div>
                    <div className={listmenu[4]==false?"btn-box-perso-fodil":"btn-box-clicked-fodil"} onClick = {()=>clickAction("/location",4)}><FaLocationArrow/><div className="space"></div><p>Localisation</p></div>
                </div>
                <div className="footer">
                   <div className="btn-perso-fodil"><FaDoorOpen/><div className="space"></div><p>Logout</p></div>
                   <div className="logo"><img src={neocity} alt="React Logo" /></div>
                   <div className="copyright"><FaCopyright/><p>2024 NEOCITY</p></div>
                </div>
        </div> 
    );
  };
export default LeftBar;