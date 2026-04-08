import React from "react";

export default class MultiplicationButton extends React.Component{
    render(){
        return(
            <button onClick={this.props.onClick}>
                Click to generate a multiplication table of 5
            </button>
        );
    }
}