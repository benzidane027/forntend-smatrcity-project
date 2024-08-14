import { useState } from "react";

import {solutionPagesNavigator} from "../main"
import CardSolution from "../../../../global/components/solution_card"
import LeftBar from '../../../left_bar/main'


import 'react-tabs/style/react-tabs.css';
import NavBar from "../../../nav_bar/main";
import Popup from "../../../../global/components/popup_component/popup";


const Categorie = [
  {id:1,name:'Neo Lighting',color:'#257cff'},
  {id:2,name:'Neo Green',color:'#15E92B'},
  {id:3,name:'Neo Trafic',color:'#df9401'},
];
const Solutions = [
  {title:'Eclairage publique',numerise:true,intelligent:true,connecte:true,categorie:1},
  {title:'Gestion de la publicité',numerise:true,intelligent:true,connecte:true,categorie:1},
  {title:'Gestion des Déchets',numerise:true,intelligent:true,connecte:true,categorie:2},
  {title:'Surveillance des mouvements',numerise:false,intelligent:true,connecte:false,categorie:2},
  {title:'Surveillance Environnementale',numerise:false,intelligent:true,connecte:false,categorie:2},
  {title:'Gestion des espaces verts',numerise:false,intelligent:true,connecte:true,categorie:2},
  {title:'Gestion des avaloirs',numerise:true,intelligent:true,connecte:false,categorie:2},
  {title:'Flux de trafic',numerise:false,intelligent:true,connecte:false,categorie:3},
  {title:'Feu de circulation',numerise:true,intelligent:true,connecte:true,categorie:3},
  {title:'Parking',numerise:true,intelligent:true,connecte:true,categorie:3},
  {title:'Station de transport',numerise:true,intelligent:true,connecte:true,categorie:3},
];
const PageOne: React.FC = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const openpopup=()=>{
    console.log('halawaaaaaaaaaaaa');
    
    return <Popup/>
  }
  return (

    <>
        {/* page one <button onClick={()=>{solutionPagesNavigator("pageTwo")}}>hello</button> */}
        {Categorie.map((cat)=>(
        <><div style={{ margin: '15px' }}><NavBar color={cat.color} title={cat.name}/></div><div className="cards_block">
            {Solutions.map((field) => (
              field.categorie==cat.id?<CardSolution title={field.title} numeriser={field.numerise} intelligent={field.intelligent} connecte={field.connecte} color={cat.color}/>:''
            ))}
          </div></>))}
        <button onClick={openpopup}>hello</button>
        <Popup/>
    </>



  );
};

export default PageOne;