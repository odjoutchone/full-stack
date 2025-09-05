//CLASS COMPONENT
import React,{Component} from "react";
import './UserProfile.css'

class UserProfile extends Component{

           constructor(props){
            super(props);
            //It gives you access to your parent component props
              this.state  = {
              name:'Sylvester',
              email:'odjoutchone@gmail.com',
              profilePicture:'https://static.vecteezy.com/system/resources/previews/027/951/137/non_2x/stylish-spectacles-guy-3d-avatar-character-illustrations-png.png'
              
            };

           }

           //Method
           render(){  //display the Output
            
            const {name,email,profilePicture} = this.state

            //HTML Structure
            return(
                <div className="container">
                    <img src={profilePicture} alt="Profile" className="image" />
                    <h2 style={{color:'red'}}>{name}</h2>
                    <p>{email}</p>
                </div>
            )


           }
  

}
export default UserProfile;

