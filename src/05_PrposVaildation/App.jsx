import React from "react";
import PropTypes from "prop-types";

class UserComponent extends React.Component{
    render(){
        return(
            <>
                <h2>PropType Demo</h2>
                <h4>Check the warning messages in the JavaScript console</h4>
                <p>Name : {this.props.Name}</p>
                <p>PreferredCities : {this.props.PreferredCities.join(', ')}</p>
                <p>Age : {this.props.Age}</p>
            </>
        );
    }   
}

UserComponent.propTypes = {
    Name: PropTypes.string.isRequired,
    PreferredCities: PropTypes.arrayOf(PropTypes.string),
    Age(props, propName){
        if(typeof props[propName] !== "number"){
            return new Error("Age must be a number");
        }
        if(props[propName] < 18 || props[propName] >60 ){
            return new Error("Age entered is " + props[propName] + ", it should be a between 18 to 60")
        }
    }
}

UserComponent.defaultProps = {
    Name : "Steve",
    PreferredCities : ["Banglore", "Chennai"],
    Age : 18
};

export default class App extends React.Component{
    render(){
        return(
            <UserComponent Name={"Ram"} PreferredCities={["Kadapa", "A.P"]} Age={23}></UserComponent>
        );
    }
}