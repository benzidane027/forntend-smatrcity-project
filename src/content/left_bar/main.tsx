import { useEffect, useState } from "react";
import { FaTable,FaUser,FaLightbulb,FaObjectGroup ,FaLocationArrow,FaCopyright ,FaStar,FaDoorOpen} from 'react-icons/fa';
import {router} from "../main_content/main"
import neocity from "../../assets/neocity.svg"

const LOCATION=[
    "/dashboard",
    "/admin",
    "/solutions",
    "/resource",
    "/location",
]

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
    useEffect(()=>{
        const list=[false,false,false,false,false]
        let location:string= router.state.location.pathname

        for (let i=0;i<list.length;i++){
            if (i==LOCATION.indexOf(location)){
                list[i]=true
            }
        }
        setListmenu(list) 
    },[])
    return (
        <div className="LeftBar">
                <h2>Wilaya de Mostaganem</h2>
                <div className="Menubox">
                    <div className={listmenu[0]==false?"my-btn-box":"my-btn-box-clicked"} onClick = {()=>clickAction("/dashboard",0)}><FaTable/><div className="space"></div><div>Tableau de bord</div></div>
                    <div className={listmenu[1]==false?"my-btn-box":"my-btn-box-clicked"} onClick = {()=>clickAction("/admin",1)}><FaUser/><div className="space"></div><div>Administrateur</div></div>
                    <div className={listmenu[2]==false?"my-btn-box":"my-btn-box-clicked"} onClick = {()=>clickAction("/solutions",2)}><FaLightbulb/><div className="space"></div><div>Solutions</div></div>
                    <div className={listmenu[3]==false?"my-btn-box":"my-btn-box-clicked"} onClick = {()=>clickAction("/resource",3)}><FaObjectGroup/><div className="space"></div><div>Resources</div></div>
                    <div className={listmenu[4]==false?"my-btn-box":"my-btn-box-clicked"} onClick = {()=>clickAction("/location",4)}><FaLocationArrow/><div className="space"></div><div>Localisation</div></div>
                </div>
                <div className="footer">
                   <div className="my-btn"><FaDoorOpen/>Logout</div>
                   <div className="logo"><img src={neocity} alt="React Logo" /></div>
                   <div className="copyright"><FaCopyright/><p>2024 NEOCITY</p></div>
                </div>
        </div> 
    );
  };
export default LeftBar;