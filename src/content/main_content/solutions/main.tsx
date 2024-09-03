import { Key, useState,useEffect } from "react";
import { useLocation ,useNavigate} from "react-router-dom";
import { Tabs, TabList, TabPanel, Tab } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import DynamicTable from "../../../global/components/dynamiq_table";
import "../../../global/styles/solution.css"
import { BeatLoader } from "react-spinners";
import Map from "../../../global/components/map";
import Popup from "../../../global/components/popup_component/popup";

interface cp{
  control_point_id:string,
  controlpointattribute_set:any,
  control_point_id_mac2:string
}
const FIELDS = [
  { label: "ID",  isLink: false, style: {border: "none"} },
  { label: "route", isLink: false, style: {border: "none"} },
  { label: "nmbr entrés", isLink: false, style:{border: "none"} },
  { label: "nmbr sortie", isLink: false, style: {border: "none"}},
  { label: "détails", isLink: false, style: {border: "none"} },
];

const DATA = [
  [{ label: "one",},{ label: "two",onTap:()=>{console.log('hhhhhhhhhhhhhhhhhh');}  },{ label: "three",  },{ label: "four",  },{ label: "five",  }],
  [{ label: "one",},{ label: "two",  },{ label: "three",  },{ label: "four",  },{ label: "five",  }],
  [{ label: "one",},{ label: "two",  },{ label: "three",  },{ label: "four",  },{ label: "five",  }],
  [{ label: "one",},{ label: "two",  },{ label: "three",  },{ label: "four",  },{ label: "five",  }],
  [{ label: "one",},{ label: "two",  },{ label: "three",  },{ label: "four",  },{ label: "five",  }],
  
];
const FIELDS2:any={}
const DATA2:any={}
const LOCATIONS:any=[]
var DEFAULTLOCATION:any={}
var fields:any;
const SolutionMain: React.FC = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [popupdata,setPopupdata]= useState({});
  const openPopup = (data:Object) => {
    console.log(data);    
    setPopupdata(data)
    setIsPopupOpen(true);
    console.log('mdrrrrrrrr');
    
  }
  const closePopup = () => setIsPopupOpen(false);
  /* const [fields, setFields] = useState([]); */
  const navigate = useNavigate();
  const [loadingfetcheddata, setLoadingfetcheddata] = useState(true);
  const location = useLocation();
  
  console.log(location.state);
  const getCpAtt2=async()=>{
    const server_url = `${import.meta.env.VITE_API_HOST}:${
      import.meta.env.VITE_API_PORT
    }/api/resource/`;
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
        console.log(data);        
        fields=data['resources']          
      })
    } catch (e) {
      console.log({"error":"server error"});
    }
    
  }
  const filteratt=async()=>{
    const myPromise=new Promise((resolve,reject)=>{
      const success = true;
      if (success) {
        console.log('promiseeeeee');
        if(fields.length>0){
          for (var i=0;i<location.state['controlpoint_set'].length;i++){
            FIELDS2[location.state['controlpoint_set'][i]['control_point_id']]=[{ label: "ID",  isLink: false, style: {border: "none"} }]
            for(var j=0;j<fields.length;j++){
              if (fields[j].ControlPoint==location.state['controlpoint_set'][i]['control_point_id']){
                for (var m=0;m<fields[j].resourceattribute_set.length;m++){
                  let att={ label:fields[j].resourceattribute_set[m].name,  isLink: false, style: {border: "none"} }
                  FIELDS2[location.state['controlpoint_set'][i]['control_point_id']].push(att)
                }
                break
              }
            }
          }
          for (var i=0;i<location.state['controlpoint_set'].length;i++){
            let loc={x:location.state['controlpoint_set'][i]['lat'],y:location.state['controlpoint_set'][i]['lng'],label:location.state['controlpoint_set'][i]['name']}
            LOCATIONS.push(loc)
          }
          for (var i=0;i<location.state['controlpoint_set'].length;i++){
            DATA2[location.state['controlpoint_set'][i]['control_point_id']]=[]
            for(var j=0;j<fields.length;j++){
              let d:any=[]
              let res={label:fields[j].resource_id,onTap:()=>void(0)}
              d.push(res)
              if (fields[j].ControlPoint==location.state['controlpoint_set'][i]['control_point_id']){
                let loc={x:fields[j].lat,y:fields[j].lng,label:fields[j].name}
                LOCATIONS.push(loc)
                for (var m=0;m<fields[j].resourceattribute_set.length;m++){
                  let att={ label:fields[j].resourceattribute_set[m].name,  isLink: false, style: {border: "none"} }
                  console.log("olmooo");                  
                  console.log(fields[j]);
                  let a=   fields[j]             
                  res={label:fields[j].resourceattribute_set[m].value,onTap:()=>{openPopup(a)}}
                  d.push(res)
                }
                DATA2[location.state['controlpoint_set'][i]['control_point_id']].push(d)
              }
            }
          }
          
          console.log('locationsssssssssssss');
          console.log(LOCATIONS);
          DEFAULTLOCATION=LOCATIONS[0]
          
          
        }
        resolve('success!');
      } else {
        reject('Error!');
      }      
    })
    myPromise.then(result=>{
      console.log(fields);
      console.log(FIELDS2);    
      console.log(fields.length);
      setLoadingfetcheddata(false)
    }).catch(error => {
      console.error('There has been a problem with your fetch operation:', error);
    });
  };
  useEffect(() => {
    new Promise(async(resolve,reject)=>{
      console.log('promiseeeeee2222');
      await getCpAtt2()
      const success = true;
      if (success) {
        resolve('Successs!');
      } else {
        reject('Error!');
      }
    }).then((result)=>{
      filteratt()
    })
    
    
    
  },[])
  return (
    <Tabs selectedIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
      <TabList>
        <Tab>Statistiques</Tab>
        <Tab>Map</Tab>
      </TabList>
      <TabPanel>
        {loadingfetcheddata?(<div className="d-flex justify-content-center">
          <BeatLoader
            color="rgba(0,0,255,0.9)"
            loading={true}
            size={20}
          />
        </div>):(location.state['controlpoint_set'].map((data:cp)=>(
          <div key={data['control_point_id']}>
            <div className="cp_box">
              <div className="cp_items">Controle point</div>
              <div className="cp_items">ID:{data['control_point_id_mac2']}</div>
              {/* {data['controlpointattribute_set'].map((res:any)=>(
                <div className="cp_parameters">{res['value']}</div>
              ))} */}
              <div className="cp_button" onClick={()=>navigate("/solutions/main/cpconfig",{state:[data,location.state,fields]})}>Configuration</div>
            </div>
            <DynamicTable  fields={FIELDS2[data['control_point_id']]} data={DATA2[data['control_point_id']]} headerStyle={{border: "none"}} />
            <Popup  data={popupdata} isopen={isPopupOpen} onclose={closePopup} /> 
          </div>                  
        )))}
          
      </TabPanel>
      <TabPanel>
      <div
          className=""
          style={{
            height: "80vh",
            width: "100%",
            overflow: "hidden",
            border: "1px solid black",
          }}
        >
          <Map
            lat={DEFAULTLOCATION.x}
            lng={DEFAULTLOCATION.y}
            position={LOCATIONS}
          />
        </div>
      </TabPanel>
    </Tabs>
  );
};
export default SolutionMain;