import React from 'react';
import MultiplicationButton from './MultiplicationButton';
import MultiplicationTable from './MultiplicationTable';
import './index.css';
 
export default class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      multiplicationTable: [],
    };
  }
 
  generateTable = () => {
    this.setState((prevState) => {
      const nextNumber = prevState.multiplicationTable.length + 1;
      if(nextNumber <=10){
      const newRow = `5 x ${nextNumber} = ${5 * nextNumber}`;
      return {
        multiplicationTable: [...prevState.multiplicationTable, newRow],
      };
    }else {
        return prevState;
    }
    });
  };
 
  render() {
    return (
      <>
        <MultiplicationButton onClick={this.generateTable} />
        <MultiplicationTable table={this.state.multiplicationTable} />
      </>
    );
  }
}
 
