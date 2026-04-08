import React from "react";

export default class App extends React.Component{
    render(){
        return(
            <>
            <h3>CompanyName = {this.props.CompanyName}</h3>  
            <h3>CopmanyLocation = {this.props.CopmanyLocation}</h3> 
            </>
        );
    }
}
App.defaultProps={
    CompanyName:"WIPRO",
    CopmanyLocation:"BANGLORE"
}