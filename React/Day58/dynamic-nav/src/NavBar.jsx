import {NavLink} from "react-router-dom"
import "./Navbar.css"
const Navbar = ()=>{

    return(
        <nav>
            <ul>
                <li>
                    <NavLink to="/" activeClassName="active" exact>
                     Home
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/about" activeClassName="active" exact>
                     About
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/contact" activeClassName="active" exact>
                     Contact
                    </NavLink>
                </li>
            </ul>
        </nav>
    )




}
export default Navbar;