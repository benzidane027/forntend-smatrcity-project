import { useState } from "react";
import { useLocation } from "react-router-dom";
import { _Location } from "./interface";

const Map: React.FC = () => {

  const location=useLocation()
  const _location:_Location=location.state
  return (
    <>
       
    </>
  );
};

export default Map;
