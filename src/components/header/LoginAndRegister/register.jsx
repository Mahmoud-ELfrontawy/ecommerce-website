
import { Link, useNavigate } from "react-router"
import PageTransition from "../../PageTransition"
import "./LoginAndRegister.css"
import { useState } from "react"
import toast from "react-hot-toast"

function Register() {

    const [dataForm, SetdataForm] = useState({ UserName: "", Email: "", password: "" })
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        if (dataForm.Email === "" || dataForm.password === "" || dataForm.UserName === "") {
            toast.error("Invalid email or password", {
                position: "bottom-right",
                style: {
                    background: "#FF3333",
                    color: "#fff",
                    borderRadius: "5px",
                    padding: "14px"
                }
            });
        } else {
            toast.success(`Welcome ${dataForm.UserName}`, {
                position: "top-right",
                style: {
                    background: "#148040",
                    color: "#fff",
                    borderRadius: "5px",
                    padding: "14px"
                }
            });
            setTimeout(() => {
                navigate("/")
            }, 2500)
        }
    }

    return (
        <PageTransition>
            <div className="signin sec_form">
                <div className="form_container">
                    <p className="title">Welcome back</p>
                    <form action="" className="form" onSubmit={handleSubmit}>
                        <input type="text" placeholder="UserName" onChange={(e) => SetdataForm({
                            ...dataForm, UserName: e.target.value
                        })} />
                        <input type="email" placeholder="Email" onChange={(e) => SetdataForm({
                            ...dataForm, Email: e.target.value
                        })} />
                        <input type="password" placeholder="password" onChange={(e) => SetdataForm({
                            ...dataForm, password: e.target.value
                        })} />
                        <button to={"/"} className="form-btn text-center">Sign Up</button>
                    </form>
                    <p className="sign-up-label">
                        have an account? <Link to={"/login"} className="sign-up-link">Login</Link>
                    </p>
                    <div className="buttons-container">
                        <div className="google-login-button">
                            <i className="fa-brands fa-google"></i>
                            <span>Sign Up with Google</span>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    )
}

export default Register