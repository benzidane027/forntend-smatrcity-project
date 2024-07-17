import { useState } from "react";
interface Field {
  column: string;
  onTap(): undefined;
  isLink: boolean;
  style: object;
}

interface props {
  globalStyle?: object;
  tableStyle?: object;
  fieldStyle?: object;
  dataStyle?: object;

  fields: Field[];
  data: object[];
}
const DynamicTable: React.FC<props> = (props: props) => {
  return <div style={props.globalStyle}>

    
  </div>;
};

export default DynamicTable;
