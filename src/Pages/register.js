import { useState } from "react";
import DefaultInput from "../Components/MyInput/input";
import DefaultTitle from "../Components/MyTitle/title";

function RegisterForm() {
    const [info, setInfo] = useState({
        email: "",
        name: "",
        username: "",
        password: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState({
        errEmail: "",
        errName: "",
        errUsername: "",
        errPassword: "",
        errConfirm: "",
    });

    const [showPassword] = useState(false);
    const [showConfirm] = useState(false);

    const handleForm = (e) => {
        const { name, value } = e.target;

        setInfo({
            ...info,
            [name]: value,
        });

        switch (name) {
            case "email":
                setErrors({
                    ...errors,
                    errEmail:
                        value.length === 0
                            ? "Email is required"
                            : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
                                && "Invalid email format"
                });
                break;

            case "name":
                setErrors({
                    ...errors,
                    errName: value.length === 0 && "Name is required",
                });
                break;

            case "username":
                setErrors({
                    ...errors,
                    errUsername:
                        value.length === 0
                            ? "Username is required"
                            : /\s/.test(value)
                                &&"Username must not contain spaces"
                });
                break;

            case "password":
                setErrors({
                    ...errors,
                    errPassword:
                        value.length === 0
                            ? "Password is required"
                            : value.length < 8
                                ? "Password must be at least 8 characters"
                                : !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]+$/.test(
                                    value
                                )
                                    &&"Password must contain uppercase, lowercase, digit, and special character",
                                    
                    errConfirm:
                        info.confirmPassword && value !== info.confirmPassword
                            &&"Passwords do not match"     
                });
                break;

            case "confirmPassword":
                setErrors({
                    ...errors,
                    errConfirm:
                        value.length === 0
                            ? "Confirm password is required"
                            : value !== info.password
                                && "Passwords do not match"
                });
                break;
            default:
                break;
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    const isDisabled =
        errors.errEmail ||
        errors.errName ||
        errors.errUsername ||
        errors.errPassword ||
        errors.errConfirm ||
        !info.email ||
        !info.name ||
        !info.username ||
        !info.password ||
        !info.confirmPassword;

    return (
        <div className="container mt-5">
            <DefaultTitle myTitle="Registration Form" />
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <DefaultInput
                        myType="email"
                        myClass={errors.errEmail ? "is-invalid" : "is-valid"}
                        myLabel="Email Address"
                        myName="email"
                        myValue={info.email}
                        myFunction={handleForm}
                    />
                    <p className="text-danger">{errors.errEmail}</p>
                </div>

                <div className="mb-3">
                    <DefaultInput
                        myType="text"
                        myClass={errors.errName ? "is-invalid" : "is-valid"}
                        myLabel="Name"
                        myName="name"
                        myValue={info.name}
                        myFunction={handleForm}
                    />
                    <p className="text-danger">{errors.errName}</p>
                </div>

                <div className="mb-3">
                    <DefaultInput
                        myType="text"
                        myClass={errors.errUsername ? "is-invalid" : "is-valid"}
                        myLabel="Username"
                        myName="username"
                        myValue={info.username}
                        myFunction={handleForm}
                    />
                    <p className="text-danger">{errors.errUsername}</p>
                </div>


                <div className="mb-3">
                    <div className="input-group">
                        <DefaultInput
                            myClass={errors.errPassword ? "is-invalid" : info.password ? "is-valid" : ""}
                            myLabel="Password"
                            myName="password"
                            myValue={info.password}
                            myType={showPassword ? "text" : "password"}
                            myFunction={handleForm} />
                    </div>
                    <p className="text-danger"> {errors.errPassword} </p>
                </div>

                <div className="mb-3">
                    <div className="input-group">
                        <DefaultInput
                            myClass={errors.errConfirm ? "is-invalid" : info.confirmPassword ? "is-valid" : ""}
                            myLabel="Confirm Password"
                            myName="confirmPassword"
                            myValue={info.confirmPassword}
                            myType={showConfirm ? "text" : "password"}
                            myFunction={handleForm} />
                    </div>
                    <p className="text-danger"> {errors.errConfirm} </p>
                </div>
                <button
                    type="submit"
                    className="btn btn-success"
                    disabled={isDisabled}
                >
                    Register
                </button>
            </form>
        </div>
    );
}

export default RegisterForm;
