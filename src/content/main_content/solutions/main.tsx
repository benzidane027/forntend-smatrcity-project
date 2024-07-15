import { useState } from "react";
import PageOne from "./pages/page_one";
import PageTwo from "./pages/page_two";


const Solution: React.FC = (props) => {
  return (
    <div className="m-2">
      <div id="solution_navigator_pageOne" style={{ display: "block" }}>
        <PageOne />
      </div>
      <div id="solution_navigator_pageTwo" style={{ display: "none" }}>
        <PageTwo />
      </div>
    </div>
  );
};
function solutionPagesNavigator(pageId: string) {
  document
    .querySelectorAll('[id^="solution_navigator_"]')
    .forEach((e) => e.setAttribute("style", "display:none"));
  document
    .querySelector("#solution_navigator_" + pageId)
    ?.setAttribute("style", "display:block");
}

export { Solution, solutionPagesNavigator };
