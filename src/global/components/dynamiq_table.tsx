import { useState } from "react";


interface FieldLine {
  label: string;
  isLink: boolean;
  style: object;
}
interface DataLine {
  label: string;
  onTap?(): undefined;
  style?: object;
}

interface props {
  containerStyle?: object;
  tableStyle?: object;
  fieldStyle?: object;
  dataStyle?: object;
  headerStyle?: object;

  fields: FieldLine[];
  data: DataLine[][];
}
const DynamicTable: React.FC<props> = (props: props) => {
  return (
    <div style={props.containerStyle} className="p-3">
      <table
        className="table table-striped table-hover table-bordered"
        style={props.dataStyle}
      >
        <thead>
          <tr style={props.headerStyle}>
            {props.fields.map((field) => (
              <th className="text-center" style={field.style}>
                {" "}
                {field.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {props.data.map((data) => (
            <tr>
              {data.map((line) => (
                <td
                  onClick={line.onTap}
                  className="text-center"
                  style={line.style}
                >
                  {line.label}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DynamicTable;
