import { useState } from "react";
import { solutionPagesNavigator } from "../main";
import { Tabs,TabList,TabPanel,Tab } from "react-tabs";
import 'react-tabs/style/react-tabs.css';



const PageOne: React.FC = () => {
  const [tabIndex, setTabIndex] = useState(0);
  return (
    <Tabs selectedIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
      <TabList>
        <Tab>Statistiques</Tab>
        <Tab>Map</Tab>
      </TabList>
      <TabPanel>one</TabPanel>
      <TabPanel>two</TabPanel>
    </Tabs>
  );
};

export default PageOne;
