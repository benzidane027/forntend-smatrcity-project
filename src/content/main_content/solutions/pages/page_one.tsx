import { useState } from "react";

import {solutionPagesNavigator} from "../main"
import CardSolution from "../../../../global/components/solution_card"


import 'react-tabs/style/react-tabs.css';




const PageOne: React.FC = () => {
  const [tabIndex, setTabIndex] = useState(0);
  return (

    <>
        {/* page one <button onClick={()=>{solutionPagesNavigator("pageTwo")}}>hello</button> */}
        <div className="cards_block">
          <CardSolution />
          <CardSolution />
          <CardSolution />
        </div>
        
    </>



  );
};

export default PageOne;
