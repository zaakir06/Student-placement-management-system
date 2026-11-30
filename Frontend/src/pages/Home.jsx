import { useNavigate } from "react-router-dom";
function Home(){
  const navigate = useNavigate();
  return(
    <div>
      <h1>Placement Managaement System</h1>
      <p>Welcome to Home Page</p>
      <button onClick={()=> navigate("/login")}>Login</button>
      <button onClick={()=> navigate("/register")}>Register</button>
    </div>
  );
}
export default Home;