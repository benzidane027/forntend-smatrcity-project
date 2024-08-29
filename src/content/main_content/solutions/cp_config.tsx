import { Key, useState,useEffect ,useRef} from "react";
import { useLocation } from "react-router-dom";
import { Tabs, TabList, TabPanel, Tab } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import DynamicTable from "../../../global/components/dynamiq_table";
import "../../../global/styles/solution.css"
import { BeatLoader } from "react-spinners";

const CPConfig: React.FC = () => {
    const [tabIndex, setTabIndex] = useState(0);
    const location = useLocation();
    const a=useRef(null)
    const confirmaction=()=>{
      location.state['controlpointattribute_set'].map((data:any)=>{console.log(data);}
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
            <p className="fw-bold">ID:{location.state['control_point_id_mac2']}</p>
            </div>
            <div className="ps-3">
            <p className="fw-bold">Paramétre</p> 
            <div className="p-3 d-flex  align-items-center">
                {location.state['controlpointattribute_set'].map((data:any)=>(
                    <div className="col-sm-1 col-md-2">
                        <p >{data['name']}</p>
                        <input className="w-50 justify-content-center form-control" type="text" id={data['controlPointAttribute_id']} name="att" defaultValue={data['value']} onInput={(e) => {console.log(e.target!.value);
                        }}></input>
                        {/* <p className="text-center">{data['value']}</p> */}
                    </div>
                ))}                
            </div>
            <div className=" d-flex justify-content-center p-5">
                <div className="col-sm-2 col-md-2">
                            <div className="text-center bg-danger p-3 text-white rounded-4 fw-bold" style={{cursor:"pointer"}}>Annuler</div>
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
