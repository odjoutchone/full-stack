import { Link,Outlet } from "react-router-dom";

function Profile(){
    return (
        <div>
            <h2>User Profile</h2>
            <nav>
                <Link to="setting">Go to setting</Link>
            </nav>


            <Outlet />
        </div>
    )
}

export default Profile;

