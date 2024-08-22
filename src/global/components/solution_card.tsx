import { useState } from "react";
import img from "../../assets/neo2.jpeg"
import { Action } from "redux";
interface props {
  title?: string;
  numeriser?:boolean,
  intelligent?:boolean,
  connecte?:boolean,
  color?:string,
  click_action?:() => void
}
const CardSolution: React.FC <props>= (props: props) => {
  const default_color=props.color?.length?'linear-gradient(to right,'+props.color+', transparent), url('+img+')':"linear-gradient(to right, #257cff,transparent), url("+img+")"
  return (
    <>
        <div className="Card_div" style={{backgroundImage:default_color}} onClick={props.click_action}>
            <div className="card-title"><h1>{props.title}</h1></div>
            <div className="parameters">
                {props.numeriser?<div className="parameter">
                    <p>{props.title}</p>
                    <h5>numériser</h5>
                    <div className='level_box'>niveau 1</div>
                </div>:''}
                {props.intelligent?<div className="space"></div>:''}
                {props.intelligent?<div className="parameter">
                    <p>{props.title}</p>
                    <h5>intelligent</h5>
                    <div className='level_box'>niveau 2</div>
                </div>:''}
                {props.connecte?<div className="space"></div>:''}
                {props.connecte?<div className="parameter">
                    <p>{props.title}</p>
                    <h5>connecté</h5>
                    <div className='level_box'>niveau 3</div>
                </div>:''}
            </div>
        </div>
        
    </>
  );
};

export default CardSolution;

