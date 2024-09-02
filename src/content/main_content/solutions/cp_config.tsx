import { Key, useState,useEffect ,useRef} from "react";
import { useLocation,useNavigate} from "react-router-dom";
import { Tabs, TabList, TabPanel, Tab } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import DynamicTable from "../../../global/components/dynamiq_table";
import "../../../global/styles/solution.css"
import { BeatLoader } from "react-spinners";
const apiHost = import.meta.env.VITE_API_HOST;
const apiPort=import.meta.env.VITE_API_PORT

const CPConfig: React.FC = () => {
    const [tabIndex, setTabIndex] = useState(0);
    const location = useLocation();
    const navigate = useNavigate();
    const a=useRef(null)
    const confirmaction=async()=>{
      location.state[0]['controlpointattribute_set'].map(async(data:any)=>{
        console.log(data);
        let input:any=document.getElementById(data['controlPointAttribute_id'])
        console.log(input?.value);
        const apiAccess = `Bearer ${import.meta.env.VITE_TEMP_ACCESS}`;
        
        console.log("access");
        
        const server_data = new FormData();
        const server_url=apiHost+':'+apiPort+'/api/controlpointatt/?id='+data['controlPointAttribute_id']
        server_data.append("value",input?.value);
        let updatedata=JSON.stringify(
          {'value':input?.value}
        )
        if (data['name']=="light intensity" && input.value>100){
          input.value=100
        }
        if (data['name']=="light intensity" && input.value<0){
          input.value=0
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
            
          })
        } catch (e) {
          // console.log({"error":"server error"});
        }
           
      }
      )
    }
    return (
        <Tabs selectedIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
          <TabList>
            <Tab>Statistiques</Tab>
            <Tab>Map</Tab>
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
                  <div className="col-sm-1 col-md-2">
                      <p >{data['name']}</p>
                      <input className="w-50 justify-content-center form-control" type="text" id={data['controlPointAttribute_id']} name="att" defaultValue={data['value']} onInput={(e) => {console.log('e.target!.value');
                      }}></input>
                      {/* <p className="text-center">{data['value']}</p> */}
                  </div>
              ))}                
          </div>):
          (<div>mode2</div>
            )}
            
            <div className=" d-flex justify-content-center p-5">
                <div className="col-sm-2 col-md-2">
                            <div className="text-center bg-danger p-3 text-white rounded-4 fw-bold" onClick={()=>navigate("/solutions/main",{state:location.state[1]})} style={{cursor:"pointer"}}>Annuler</div>
                </div>
                <div className="col-sm-1 col-md-1"></div>
                <div className="col-sm-2 col-md-2">
                            <div className="text-center bg-success p-3 text-white rounded-4 fw-bold " onClick={confirmaction} style={{cursor:"pointer"}}>Confirmer</div>
                </div>
                </div>
            </div>    
          </TabPanel>
          <TabPanel></TabPanel>
        </Tabs>
      );
}
export default CPConfig;
