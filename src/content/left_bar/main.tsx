import { useEffect, useState } from "react";
import '../../global/styles/globalstyle.css'
import { FaTable,FaUser,FaLightbulb,FaObjectGroup ,FaLocationArrow,FaCopyright ,FaStar,FaDoorOpen} from 'react-icons/fa';
const LeftBar: React.FC = () => {
    const apiUrl = import.meta.env.VITE_API_HOST;
    const[listmenu,setListmenu]=useState([false,false,false,false,false])
    const clickAction=(_x: number)=>{
        var list=[false,false,false,false,false]
        for (var i=0;i<list.length;i++){
            if (i==_x){
                list[i]=true
            }
        }
        setListmenu(list) 
    }
    return (
        <div className="LeftBar">
                <h1>Wilaya de Mostaganem</h1>
                <div className="Menubox">
                    <div className={listmenu[0]==false?"btn-box":"btn-box-clicked"} onClick = {()=>clickAction(0)}><FaTable/><div className="space"></div><p>Tableau de bord</p></div>
                    <div className={listmenu[1]==false?"btn-box":"btn-box-clicked"} onClick = {()=>clickAction(1)}><FaUser/><div className="space"></div><p>Administrateur</p></div>
                    <div className={listmenu[2]==false?"btn-box":"btn-box-clicked"} onClick = {()=>clickAction(2)}><FaLightbulb/><div className="space"></div><p>Solutions</p></div>
                    <div className={listmenu[3]==false?"btn-box":"btn-box-clicked"} onClick = {()=>clickAction(3)}><FaObjectGroup/><div className="space"></div><p>Resources</p></div>
                    <div className={listmenu[4]==false?"btn-box":"btn-box-clicked"} onClick = {()=>clickAction(4)}><FaLocationArrow/><div className="space"></div><p>Localisation</p></div>
                    <div><FaTable/><div className="space"></div><p>Tableau de bord</p></div>
                    <div><FaUser/><div className="space"></div><p>Administrateur</p></div>
                    <div><FaLightbulb/><div className="space"></div><p>Solutions</p></div>
                    <div><FaObjectGroup/><div className="space"></div><p>Resources</p></div>
                    <div><FaLocationArrow/><div className="space"></div><p>Localisation</p></div>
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