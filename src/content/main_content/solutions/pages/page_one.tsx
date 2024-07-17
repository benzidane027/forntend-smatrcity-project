import { useState } from "react";
import {solutionPagesNavigator} from "../main"
import CardSolution from "../../../../global/components/solution_card"
const PageOne: React.FC = () => {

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