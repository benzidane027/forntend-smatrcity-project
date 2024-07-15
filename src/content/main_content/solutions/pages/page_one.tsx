import { useState } from "react";
import {solutionPagesNavigator} from "../main"
const PageOne: React.FC = () => {

  return (
    <>
        page one <button onClick={()=>{solutionPagesNavigator("pageTwo")}}>hello</button>
    </>
  );
};

export default PageOne;