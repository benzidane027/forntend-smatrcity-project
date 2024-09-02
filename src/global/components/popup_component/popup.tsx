import { useState } from "react";
import { Tabs, TabList, TabPanel, Tab } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ('./popup.css')
const Popup: React.FC<any> = (props:{data:any,isopen:boolean,onclose:()=>null}) => {
  const closepopup=()=>{
    let a=document.getElementById('popup-box')
    if(a!=null){
      a.style.display='none'
    }
    
  }
  console.log(props.data);
  
  const [tabIndex, setTabIndex] = useState(0);
  const[controle_id,setControle_id]=useState(20240524260023)
  const[caracter,setCaracter]=useState('Intensité lumineuse')
  const[listcara,setListcara]=useState([['2','Plan2'],['3','Plan3'],['4','Plan4'],['5','Plan5']])
  const[listhistory,setListhistory]=useState([
  {id:1,'date':'2024-05-13','time':'23:20','value':20},
  {id:2,'date':'2024-05-14','time':'02:20','value':30},
  {id:3,'date':'2024-05-14','time':'05:20','value':0},
  {id:4,'date':'2024-05-14','time':'20:20','value':30},
  {id:5,'date':'2024-05-14','time':'22:20','value':60},
  ])
  if (!props.isopen) return null;
  return (
    
        <div className="popup-box" id="popup-box">
            <div className="popup-inner">
              <div className="btn_close" onClick={props.onclose}>X</div>
              <Tabs selectedIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
                <TabList>
                  <Tab>Manuelle</Tab>
                  <Tab>Planification</Tab>
                  <Tab>Creation planification</Tab>
                </TabList>
                <TabPanel>
                  <div className="manuelle-box">
                    <div className="left-box">
                      <div>Controle ID: {props.data['ControlPoint']}</div>
                      <div className="cara-box">{props.data['resourceattribute_set'][0]['name']} :<input className="w-50 justify-content-center form-control" type="text" id={props.data['resourceattribute_set'][0]['resourceAtt_id']} name="att" defaultValue={props.data['resourceattribute_set'][0]['value']} onInput={(e) => {console.log('e.target!.value');}}/>{/* <select name="cars" id="cars">
                                {listcara.map((e,index)=>(
                                  <option key={index} value={e[0]}>{e[1]}</option>
                                ) 
                                )}
                                
                              </select> */}
                              <div className="btns-box">
                                  <div className="btn_cancel" onClick={props.onclose}>Annuler</div>
                                  <div className="space"></div>
                                  <div className="btn_confirm" onClick={props.onclose}>Confirmation</div>
                              </div>
                      </div>
                      
                    </div>
                    <div className="middle-box">

                    </div>
                    <div className="right-box">
                      <p>Historiques</p>
                      <div className="history-table">
                        {listhistory.map((v)=>(
                          <div key={v.id} className="history-line">
                            <div className="case-date">{v['date']}</div>
                            <div className="case-houre">{v['time']}</div>
                            <div className="case-value">{v['value']}%</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                </TabPanel>
                <TabPanel>
                  <div className="w-100  text-center justify-content-center fw-bold pt-3">Controle ID:  {props.data['ControlPoint']}</div>
                  <div className="w-100  text-center justify-content-center fw-bold pt-3 pb-5">Plan:  <select name="cars" id="cars">
                                {listcara.map((e,index)=>(
                                  <option key={index} value={e[0]}>{e[1]}</option>
                                ) 
                                )}</select> </div>
                  <div className="btns-box">
                                  <div className="btn_cancel" onClick={props.onclose}>Annuler</div>
                                  <div className="space"></div>
                                  <div className="btn_confirm" onClick={props.onclose}>Confirmation</div>
                  </div>
                </TabPanel>
                <TabPanel>Creation planification</TabPanel>
              </Tabs>
            </div>
        </div>

  );
};

export default Popup;