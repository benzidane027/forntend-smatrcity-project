import { Key, useState,useEffect ,useRef} from "react";
import { useLocation,useNavigate} from "react-router-dom";
import { Tabs, TabList, TabPanel, Tab } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import DynamicTable from "../../../global/components/dynamiq_table";
import "../../../global/styles/solution.css"
import { BeatLoader } from "react-spinners";
import Switch  from "react-switch";
import { convert_cp_values ,convert_cp_valuespercent} from "../../../utils/main";
const apiHost = import.meta.env.VITE_API_HOST;
const apiPort=import.meta.env.VITE_API_PORT
import Map from "../../../global/components/map";
import TimePicker from 'react-time-picker';
var LOCATIONS:any=[]
const CPConfig: React.FC = () => {
    const [tabIndex, setTabIndex] = useState(0);
    const [checked,setChecked]=useState(false)
    const [waiting,setWaiting]=useState(false)
    const [value, onChange] = useState('10:00');
    const location = useLocation();
    const navigate = useNavigate();
    const a=useRef(null)
    const[listcara,setListcara]=useState([[0,'0%'],[10,'10%'],[20,'20%'],[30,'30%'],[40,'40%'],[50,'50%'],[60,'60%'],[70,'70%'],[80,'80%'],[90,'90%'],[100,'100%']])
    const confirmplanaction=async()=>{
      console.log('confirm');
      
    }
    const cancelplanaction=async()=>{
      let id="appt-time"
      for (var i=1;i<10;i++){
        let input:any=document.getElementById("appt-time"+i)
        input.value=''
      }
      let input:any=document.getElementById("name_planification")
        input.value=''
    }
    const confirmaction=async()=>{
      setWaiting(true)
      location.state[0]['controlpointattribute_set'].map(async(data:any)=>{
        console.log(data);
        let input:any=document.getElementById(data['controlPointAttribute_id'])
        console.log(input?.value);
        const apiAccess = `Bearer ${import.meta.env.VITE_TEMP_ACCESS}`;
        
        console.log("access");
        
        const server_data = new FormData();
        const server_url=apiHost+':'+apiPort+'/api/controlpointatt/?id='+data['controlPointAttribute_id']
        server_data.append("value",input?.value);
        let updatedata
        if (data['name']=="light intensity" && input.value>100){
          input.value=100
        }
        if (data['name']=="light intensity" && input.value<0){
          input.value=0
        }
        if(data['name']=="power line"){
          updatedata=JSON.stringify(
            {'value':checked?1:0}
          )
        }
        else{
          updatedata=JSON.stringify(
            {'value':convert_cp_valuespercent(input?.value)}
          )
        }
        
        
        try {
          await fetch(server_url, {
            method: "PUT",          
            body:updatedata,
            headers: {
              Authorization: apiAccess,
              "Content-Type": "application/json",
            },
          }).then((response)=>{
            return response.json();        
          }).then((data)=>{
            // console.log(data['access']);
            setWaiting(false)
          })
        } catch (e) {
          // console.log({"error":"server error"});
        }
           
      }
      )
    }
    useEffect(() => {
      console.log('loggggggggggggggggggggg');
      
      console.log(location.state);
      
      location.state[0]['controlpointattribute_set'].map((data:any)=>{
        if(data['name']=="power line"){
          if(data['value']=='1'){
            setChecked(true)
          }
          else{
            setChecked(false)
          }
        }
      }
      )
      LOCATIONS=[]
      let loc={x:location.state[0]['lat'],y:location.state[0]['lng'],label:location.state[0]['name']}
          LOCATIONS.push(loc)
      for(var j=0;j<location.state[2].length;j++){
        if (location.state[2][j].ControlPoint==location.state[0]['control_point_id']){
          let loc={x:location.state[2][j].lat,y:location.state[2][j].lng,label:location.state[2][j].name}
          LOCATIONS.push(loc)
        }
      }
    },[])
    return (
        <Tabs selectedIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
          <TabList>
            <Tab>Statistiques</Tab>
            <Tab>Map</Tab>
            <Tab>Planification</Tab>
          </TabList>
          <TabPanel>
            <div className="p-5">
            <p className="fw-bold">Controle point</p>
            <p className="fw-bold">ID:{location.state[0]['control_point_id_mac2']}</p>
            </div>
            <div className="ps-3">
            <p className="fw-bold">Paramétre</p> 
            {location.state[0]['mode']==0?(
              <div className="p-3 d-flex  align-items-center">
              {location.state[0]['controlpointattribute_set'].map((data:any)=>(
                  <div key={data['controlPointAttribute_id']} className="col-sm-1 col-md-2">
                      {/* {data['name']=="power line" && data['value']=='1'?{setChecked(true)}:{setChecked(false)}} */}
                      <p >{data['name']}</p>
                      {data['name']!="power line"?<input className="w-50 justify-content-center form-control" type="text" id={data['controlPointAttribute_id']} name="att" defaultValue={convert_cp_values(Number(data['value']))} onInput={(e) => {console.log('e.target!.value');
                      }}></input>:<Switch onChange={(v)=>setChecked(v)} checked={checked}/>}                      
                      {/* <p className="text-center">{data['value']}</p> */}
                  </div>
              ))}                
          </div>):
          (<div>mode2</div>
            )}
            {waiting?(<div className=" d-flex justify-content-center p-5">
              <BeatLoader
              color="rgba(0,0,255,0.9)"
              loading={true}
              size={20}
              />
            </div>):
            (<div className=" d-flex justify-content-center p-5">
                <div className="col-sm-2 col-md-2">
                            <div className="text-center bg-danger p-3 text-white rounded-4 fw-bold" onClick={()=>navigate("/solutions/main",{state:location.state[1]})} style={{cursor:"pointer"}}>Annuler</div>
                </div>
                <div className="col-sm-1 col-md-1"></div>
                <div className="col-sm-2 col-md-2">
                            <div className="text-center bg-success p-3 text-white rounded-4 fw-bold " onClick={confirmaction} style={{cursor:"pointer"}}>Confirmer</div>
                </div>
                </div>
            )}
            </div>
            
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
            lat={location.state[0]['lat']}
            lng={location.state[0]['lng']}
            position={LOCATIONS}
          />
        </div>
          </TabPanel>
          <TabPanel>
          <div className=" d-flex justify-content-center p-5">
            <div className=" d-flex col-sm-3 col-md-3">
                      <input id="appt-time1" type="time" step="00:00" name="appt-time" className="w-50 form-control" />
                      <select name="cars" id="cars">
                                  {listcara.map((e,index)=>(
                                    <option key={index} value={e[0]}>{e[1]}</option>
                                  ) 
                                  )}</select>
            </div>
            <div className=" d-flex col-sm-3 col-md-3">
                      <input id="appt-time2" type="time" step="00:00" name="appt-time" className="w-50 form-control" />
                      <select name="cars" id="cars">
                                  {listcara.map((e,index)=>(
                                    <option key={index} value={e[0]}>{e[1]}</option>
                                  ) 
                                  )}</select>
            </div>
            <div className=" d-flex col-sm-3 col-md-3">
                      <input id="appt-time3" type="time" step="00:00" name="appt-time" className="w-50 form-control" />
                      <select name="cars" id="cars">
                                  {listcara.map((e,index)=>(
                                    <option key={index} value={e[0]}>{e[1]}</option>
                                  ) 
                                  )}</select>
            </div>
          </div>
          <div className=" d-flex justify-content-center p-5">
            <div className=" d-flex col-sm-3 col-md-3">
                      <input id="appt-time4" type="time" step="00:00" name="appt-time" className="w-50 form-control" />
                      <select name="cars" id="cars">
                                  {listcara.map((e,index)=>(
                                    <option key={index} value={e[0]}>{e[1]}</option>
                                  ) 
                                  )}</select>
            </div>
            <div className=" d-flex col-sm-3 col-md-3">
                      <input id="appt-time5" type="time" step="00:00" name="appt-time" className="w-50 form-control" />
                      <select name="cars" id="cars">
                                  {listcara.map((e,index)=>(
                                    <option key={index} value={e[0]}>{e[1]}</option>
                                  ) 
                                  )}</select>
            </div>
            <div className=" d-flex col-sm-3 col-md-3">
                      <input id="appt-time6" type="time" step="00:00" name="appt-time" className="w-50 form-control" />
                      <select name="cars" id="cars">
                                  {listcara.map((e,index)=>(
                                    <option key={index} value={e[0]}>{e[1]}</option>
                                  ) 
                                  )}</select>
            </div>
          </div>
          <div className=" d-flex justify-content-center p-5">
            <div className=" d-flex col-sm-3 col-md-3">
                      <input id="appt-time7" type="time" step="00:00" name="appt-time" className="w-50 form-control" />
                      <select name="cars" id="cars">
                                  {listcara.map((e,index)=>(
                                    <option key={index} value={e[0]}>{e[1]}</option>
                                  ) 
                                  )}</select>
            </div>
            <div className=" d-flex col-sm-3 col-md-3">
                      <input id="appt-time8" type="time" step="00:00" name="appt-time" className="w-50 form-control" />
                      <select name="cars" id="cars">
                                  {listcara.map((e,index)=>(
                                    <option key={index} value={e[0]}>{e[1]}</option>
                                  ) 
                                  )}</select>
            </div>
            <div className=" d-flex col-sm-3 col-md-3">
                      <input id="appt-time9" type="time" step="00:00" name="appt-time" className="w-50 form-control" />
                      <select name="cars" id="cars">
                                  {listcara.map((e,index)=>(
                                    <option key={index} value={e[0]}>{e[1]}</option>
                                  ) 
                                  )}</select>
            </div>
          </div>
          <div className=" d-flex justify-content-center p-5">
            <div className=" d-flex col-sm-3 col-md-3">
            <input className="w-100 justify-content-center form-control" placeholder="Nom de planification" type="text" id={'name_planification'} name="att" defaultValue={''} onInput={(e) => {console.log('e.target!.value');}}></input>
            </div>
            <div className=" d-flex col-sm-3 col-md-3">
              <div className="text-center bg-danger p-3 text-white rounded-4 fw-bold" onClick={cancelplanaction} style={{cursor:"pointer"}}>Annuler</div>
            </div>
            <div className=" d-flex col-sm-3 col-md-3">
              <div className="text-center bg-success p-3 text-white rounded-4 fw-bold " onClick={confirmplanaction} style={{cursor:"pointer"}}>Confirmer</div>
            </div>            
          </div>
          </TabPanel>
        </Tabs>
      );
}
export default CPConfig;
