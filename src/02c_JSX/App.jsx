import React from "react";
export default class App extends React.Component{
    render(){
        const number = 5;
        const rows = [];
     
        for (let i = 1; i <= 10; i++) {
          rows.push(
            <tr key={i}>
              <td style={{border:'2px solid black'}}>{`${number} x ${i} = ${number * i}`}</td>
            </tr>
          );
        }
     
        return (
          <div>
            <h2 style={{color:'blue'}}>Multiplication Table of {number}</h2>
            <table style={{borderCollapse:'collapse', border:'2px solid black'}}>
              <tbody>
                {rows}
              </tbody>
            </table>
          </div>
        );
}
}