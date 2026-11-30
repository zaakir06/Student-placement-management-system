import { useState } from "react";
import { loginUser } from "../api/authApi";
import { useNavigate } from "react-router-dom";
function Login(){
    const navigate = useNavigate();
    const [ email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleSubmit = async(event)=> {
        event.preventDefault();
        try{
            const data = await loginUser(email,password);
            localStorage.setItem("token", data.token);
            navigate("/dashboard");
            console.log(data);
        }
        catch(error){
            console.log(error)
        }
    };
return(
    <div>
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
            <div className="login-container">
                <label htmlFor="email">Email</label>
                <input 
                type="email"
                className="login-input"
                placeholder="Enter your email id"
                value={email}
                onChange={(event)=> {
                    setEmail(event.target.value);
                }} />
            </div>
            <div>
                <label>Password</label>
                <input 
                type="password"
                placeholder="Enter your Password"
                value={password}
                onChange={(event)=> {
                    setPassword(event.target.value);
                }} />
            </div>
            <button type="submit">Login</button>
        </form>
    </div>
);   
}
export default Login;