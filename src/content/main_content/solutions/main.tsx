

import { Key, useState,useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Tabs, TabList, TabPanel, Tab } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import DynamicTable from "../../../global/components/dynamiq_table";
import "../../../global/styles/solution.css"
import { BeatLoader } from "react-spinners";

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
  [{ label: "one",},{ label: "two",  },{ label: "three",  },{ label: "four",  },{ label: "five",  }],
  [{ label: "one",},{ label: "two",  },{ label: "three",  },{ label: "four",  },{ label: "five",  }],
  [{ label: "one",},{ label: "two",  },{ label: "three",  },{ label: "four",  },{ label: "five",  }],
  [{ label: "one",},{ label: "two",  },{ label: "three",  },{ label: "four",  },{ label: "five",  }],
  [{ label: "one",},{ label: "two",  },{ label: "three",  },{ label: "four",  },{ label: "five",  }],
  
];
const FIELDS2:any={}
const DATA2:any={}
const SolutionMain: React.FC = () => {
  const [tabIndex, setTabIndex] = useState(0);
<<<<<<< HEAD
  /* const [fields, setFields] = useState([]); */
=======
  // const [fields, setFields] = useState<any>([]);
>>>>>>> 91c4c8f (some dev)
  const [loadingfetcheddata, setLoadingfetcheddata] = useState(true);
  const location = useLocation();
  var fields:any;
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
<<<<<<< HEAD
        console.log(data);        
        fields=data['resources']          
=======
        console.log('*****************************');     
        console.log('====================================');
        console.log(data);
        console.log('====================================');   
        fields=data['resources']         
>>>>>>> 91c4c8f (some dev)
      })
      filteratt()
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
        }
        resolve('success!');
      } else {
        reject('Error!');
      }      
    })
    myPromise.then(result=>{
      // console.log(fields);
      // console.log(FIELDS2);    
      // console.log(fields.length);
      setLoadingfetcheddata(false)
    }).catch(error => {
      console.error('There has been a problem with your fetch operation:', error);
    });
  };
  useEffect(() => {
     getCpAtt2()
    // new Promise(async(resolve,reject)=>{
    //   console.log('promiseeeeee2222');
     
    //   const success = true;
    //   if (success) {
    //     resolve('Successs!');
    //   } else {
    //     reject('Error!');
    //   }
    // }).then((result)=>{
     
    // })
    
    
    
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
              <div className="cp_button">Configuration</div>
            </div>
            <DynamicTable  fields={FIELDS2[data['control_point_id']]} data={DATA} headerStyle={{border: "none"}} />
          </div>                  
        )))}
                
      </TabPanel>
      <TabPanel>{location.state['name']}</TabPanel>
    </Tabs>
  );
};
export default SolutionMain;
