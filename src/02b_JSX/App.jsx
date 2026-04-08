import React from "react";
export default class App extends React.Component{
    render(){
        const tableCellStyle = {
            border: '1px dashed green',
          };
        return(
            
            <div>
                 <h1>Happing Learning-React</h1>
                 <table style={{ border: '1px dashed green', borderCollapse: 'collapse',width: '100%', textAlign: 'left' }}>
          <thead>
            <tr>
              <th style={{...tableCellStyle,backgroundColor: 'cyan' }}>Column 1<br /></th>
              <th style={{...tableCellStyle,backgroundColor: 'cyan' }}>Column 2</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={tableCellStyle}>Data 1</td>
              <td style={tableCellStyle}>Data 2</td>
            </tr>
            <tr>
              <td style={tableCellStyle}>Data 3</td>
              <td style={tableCellStyle}>Data 4</td>
            </tr>
          </tbody>
        </table>
            </div>
        );
    }
}