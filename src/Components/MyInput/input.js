import React from "react";

class DefaultInput extends React.Component {
    render() {
        return (
            <div className="form-group w-100">
                <label className="form-label">{this.props.myLabel}</label>
                <input 
                    type={this.props.myType || "text"}
                    className={`form-control ${this.props.myClass}`}
                    name={this.props.myName}
                    value={this.props.myValue}
                    onChange={this.props.myFunction}
                />
            </div>
        )
    }
}

export default DefaultInput;
