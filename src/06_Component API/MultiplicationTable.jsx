import React from "react";

export default class MultiplicationTable extends React.Component{
    render(){
        const{table}=this.props;
        return(
            <>
               <table>
                <thead>
                    <tr>
                        <th> Multiplication Table of 5</th>                     
                    </tr>
                </thead>
                <tbody>
                    {table.map((row, index)=>(
                    <tr key={index}>
                    <td>{row}</td>
                </tr>
                ))}
                </tbody>
               </table>
            
            </>
        );
    }
}

