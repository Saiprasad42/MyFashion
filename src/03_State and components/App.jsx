import React from 'react';
import Header from './Header';
import Details from './Details';

 
export default class App extends React.Component {
  state = {
    students: [
      { StudentId: 1, StudentName: 'Alice', Marks: 85 },
      { StudentId: 2, StudentName: 'Bob', Marks: 90 },
      { StudentId: 3, StudentName: 'Charlie', Marks: 75 },
      { StudentId: 4, StudentName: 'David', Marks: 95 },
      { StudentId: 5, StudentName: 'Eve', Marks: 88 }
    ]
  };
 
  render() {
    return (
      <div>
        <Header />
        <Details students={this.state.students} />
      </div>
    );
  }
}
 
