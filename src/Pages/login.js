import { useState } from "react"
import DefaultInput from "../Components/MyInput/input"
import DefaultTitle from "../Components/MyTitle/title"

function LoginForm(){

    const [info, setInfo] = useState({
        email: "",
        password: ""
    })

    const [errors, setErrors] = useState({
        errEmail: "",
        errPassword: ""
    })

    const [showPassword] = useState(false)

    const handleForm = (e) => {
        const { name, value } = e.target
        if(name === "email"){
            setInfo({
                ...info,
                email: value
            })

            setErrors({
                ...errors,
                errEmail: 
                    value.length === 0 
                        ? "Email is Required" 
                        : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) 
                            && "Email is not valid" 
                            
            })

        }else if(name === "password"){
            setInfo({
                ...info,
                password: value
            })

            setErrors({
                ...errors,
                errPassword: 
                    value.length === 0 
                        ? "Password is Required" 
                        : value.length < 8 
                            && "Password must be at least 8 characters"
            })
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
    }

    return(
        <div className="container mt-5">
            <DefaultTitle myTitle="Login Form"></DefaultTitle>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <DefaultInput 
                        myClass={errors.errEmail ? "is-invalid" : info.email ? "is-valid" : ""}
                        myLabel="Email"
                        myName="email"
                        myValue={info.email} 
                        myFunction={handleForm} />
                    <p className="text-danger"> {errors.errEmail} </p>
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

                <button 
                    disabled={errors.errEmail || errors.errPassword || !info.email || !info.password}
                    type="submit" 
                    className="btn btn-primary"> 
                    Submit 
                </button>
            </form>
        </div>
    )
}

export default LoginForm
