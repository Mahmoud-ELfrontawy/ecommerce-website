
import { Link, useNavigate } from "react-router"
import PageTransition from "../../PageTransition"
import "./LoginAndRegister.css"
import { useState } from "react"
import toast from "react-hot-toast"

function Login() {

    const [dataForm, SetdataForm] = useState({ Email: "", password: "" })
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        if (dataForm.Email === "" || dataForm.password === "") {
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
            toast.success("Welcome back", {
                position: "top-right",
                style: {
                    background: "#29aa5b",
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
            <section className="signin sec_form">
                <div className="form_container">
                    <p className="title">Welcome back</p>
                    <form action="" className="form" onSubmit={handleSubmit}>
                        <input type="email" placeholder="Email" onChange={(e) => SetdataForm({
                            ...dataForm, Email: e.target.value
                        })} />
                        <input type="password" placeholder="password" onChange={(e) => SetdataForm({
                            ...dataForm, password: e.target.value
                        })} />
                        <p className="page-link">
                            <a href="#" className="page-link-label">Forgot password</a>
                        </p>
                        <button className="form-btn text-center">Login</button>
                    </form>
                    <p className="sign-up-label">
                        Don't have an account? <Link to={"/register"} className="sign-up-link">sign up</Link>
                    </p>
                    <div className="buttons-container">
                        <div className="google-login-button">
                            <i className="fa-brands fa-google"></i>
                            <span>Login with Google</span>
                        </div>
                    </div>
                </div>
            </section>
        </PageTransition>
    )
}

export default Login