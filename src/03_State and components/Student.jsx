import React from "react";

export default class Student extends React.Component{
    render(){
        return(
            <tr>
                <td>{this.props.StudentId}</td>
                <td>{this.props.StudentName}</td>
                <td>{this.props.Marks}</td>
            </tr>         
        );
    }
}