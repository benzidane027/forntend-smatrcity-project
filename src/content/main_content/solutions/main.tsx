

import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Tabs, TabList, TabPanel, Tab } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import DynamicTable from "../../../global/components/dynamiq_table";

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

const SolutionMain: React.FC = () => {
  const [tabIndex, setTabIndex] = useState(0);
  const location = useLocation();
  return (
    <Tabs selectedIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
      <TabList>
        <Tab>Statistiques</Tab>
        <Tab>Map</Tab>
      </TabList>
      <TabPanel>
        <DynamicTable fields={FIELDS} data={DATA} headerStyle={{border: "none"}} />
      </TabPanel>
      <TabPanel>{location.state['name']}</TabPanel>
    </Tabs>
  );
};
export default SolutionMain;
