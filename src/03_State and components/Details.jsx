import React from "react";
import Student from './Student';


export default class Details extends React.Component{
    render(){
        let studentNodes = this.props.students.map(student => (
            <Student key= {student.StudentId} StudentId={student.StudentId} StudentName={student.StudentName} 
                Marks={student.Marks} >              
            </Student>
        ));
        return(
            <>
               <table className="details">
                <thead>
                    <tr>
                        <th>StudentId</th>
                        <th>StudentName</th>
                        <th>Marks</th>
                    </tr>
                </thead>
                <tbody>
                    {studentNodes}
                </tbody>
               </table>
            </>
        );
    }
}