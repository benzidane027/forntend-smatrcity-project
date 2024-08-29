import { useState,useEffect } from "react";
//import {solutionPagesNavigator} from "../main"
import CardSolution from "../../../global/components/solution_card"
import LeftBar from '../../left_bar/main'
import { BeatLoader } from "react-spinners";
import 'react-tabs/style/react-tabs.css';
import NavBar from "../../nav_bar/main";
import Popup from "../../../global/components/popup_component/popup";
import { useNavigate } from "react-router-dom";
const apiHost = import.meta.env.VITE_API_HOST;
const apiPort=import.meta.env.VITE_API_PORT

const Categorie = [
  {id:1,name:'Neo Lighting',color:'#257cff'},
  {id:2,name:'Neo Green',color:'#15E92B'},
  {id:3,name:'Neo Trafic',color:'#df9401'},
];
const Solutions = [
  {id:1,title:'Eclairage publique',numerise:true,intelligent:true,connecte:true,categorie:1},
  {id:2,title:'Gestion de la publicité',numerise:true,intelligent:true,connecte:true,categorie:1},
  {id:3,title:'Gestion des Déchets',numerise:true,intelligent:true,connecte:true,categorie:2},
  {id:4,title:'Surveillance des mouvements',numerise:false,intelligent:true,connecte:false,categorie:2},
  {id:5,title:'Surveillance Environnementale',numerise:false,intelligent:true,connecte:false,categorie:2},
  {id:6,title:'Gestion des espaces verts',numerise:false,intelligent:true,connecte:true,categorie:2},
  {id:7,title:'Gestion des avaloirs',numerise:true,intelligent:true,connecte:false,categorie:2},
  {id:8,title:'Flux de trafic',numerise:false,intelligent:true,connecte:false,categorie:3},
  {id:9,title:'Feu de circulation',numerise:true,intelligent:true,connecte:true,categorie:3},
  {id:10,title:'Parking',numerise:true,intelligent:true,connecte:true,categorie:3},
  {id:11,title:'Station de transport',numerise:true,intelligent:true,connecte:true,categorie:3},
];
const levels={numerise:true,intelligent:true,connecte:true}
const Solution: React.FC = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const [solutions2, setSolutions2] = useState([]);
  const [loadingfetcheddata, setLoadingfetcheddata] = useState(true);
  const navigate = useNavigate();
  const access=async()=>{
    console.log("access");
    
    const server_data = new FormData();
    const server_url=apiHost+':'+apiPort+'/api/token/'
    server_data.append("username","neocity");
    server_data.append("password","kast123456789");
    try {
      await fetch(server_url, {
        method: "POST",          
        body:server_data
      }).then((response)=>{
        return response.json();        
      }).then((data)=>{
        // console.log(data['access']);
        
      })
    } catch (e) {
      // console.log({"error":"server error"});
    }
  }
  const solutions=async()=>{
    const server_url = `${import.meta.env.VITE_API_HOST}:${
      import.meta.env.VITE_API_PORT
    }/api/solution/`;
    const apiAccess = `Bearer ${import.meta.env.VITE_TEMP_ACCESS}`;
    try {
      await fetch(server_url, {
        method: "GET",          
        headers: {
          Authorization: apiAccess,
          "Content-Type": "application/json",
        },
      }).then((response)=>{
        return response.json();        
      }).then((data)=>{
        setSolutions2(data['solutions'])   
        setLoadingfetcheddata(false)    
      })
    } catch (e) {
      // console.log({"error":"server error"});
    }
  }
  useEffect(() => {
    solutions()
  },[])
  const openpopup=()=>{
    // console.log('halawaaaaaaaaaaaa');
    <Popup/>
  }
  return (

    <>
        {/* page one <button onClick={()=>{solutionPagesNavigator("pageTwo")}}>hello</button> */}
        {loadingfetcheddata?(<div className="d-flex justify-content-center">
          <BeatLoader
            color="rgba(0,0,255,0.9)"
            loading={true}
            size={20}
          />
        </div>):
        (<div >{/* <div style={{ margin: '15px' }}><NavBar color={cat.color} title={cat.name}/></div> */}
        <div className="cards_block" >
            {solutions2.map((field) => (
             <CardSolution click_action={()=>navigate("/solutions/main",{state:field})} key={field['solution_id']} title={field['name']} numeriser={levels.numerise} intelligent={levels.intelligent} connecte={levels.connecte} color='#257cff'/>
            ))}
          </div>
        {/* <button onClick={openpopup}>hello</button> */}
        {/* <Popup/> */}</div>)
        
          }
        
    </>



  );
};

export default Solution;