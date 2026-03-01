import { Link } from "react-router-dom"
import "./Landing.css"
import Nav from "../Nav/Nav"
export default function Landing(){
    return(
        <>
        <Nav/>
        <div className="img">
            <h2>“Pure Muscle: 1969 Mustang</h2>
            <div id="buttons">
               
                <button id="login"> <Link to="/login">Login</Link></button>
                
                <Link to="/register">
                <button id="register">Register</button>
                </Link>
            </div>
        </div>
        </>
    )
}