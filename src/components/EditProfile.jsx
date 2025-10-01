import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({user}) => {


  const [firstName,setFirstName] = useState(user.firstName);
  const [lastName,setLastName] = useState(user.lastName ||"");
  const [about,setAbout] = useState(user.about)
  const [age,setAge] = useState(user.age ||"")
  const [gender,setGender] = useState(user.gender || "")
  const [photoURL,setPhotoURL] = useState(user.photoURL)
  const [showToast, setShowToast] = useState(false);
  const [error, setError] = useState("")


  const dispatch = useDispatch();

  const saveProfile = async()=>{
    setError("")
  try{
    const res = await axios.patch("http://localhost:3000/profile/edit",{
       firstName,
       lastName,
       about,
       age,
       gender,
       photoURL
    },{withCredentials:true})
    //console.log(res.data);
    dispatch(addUser(res.data));
    setShowToast(true);
    const i = setTimeout(()=>{
      setShowToast(false);
    },2000);

  }
  catch(err){
    setError(err.response.data);
    console.log(err)
  }   
  }

  return (
      <div className="card card-dash bg-slate-800 w-96">
    <div className="card-body">
    <h2 className="card-title mx-auto">Edit Profile</h2>
    <fieldset className="fieldset">
    <legend className="fieldset-legend">FirstName</legend>
    <input type="text" className="input" placeholder="Type here" value={firstName} 
    onChange  = {(e)=> setFirstName(e.target.value)}/>
    </fieldset>
    <fieldset className="fieldset">
    <legend className="fieldset-legend">LastName</legend>
    <input type="text" className="input" placeholder="Type here" value={lastName} 
    onChange  = {(e)=> setLastName(e.target.value)}/>
    </fieldset>
    <fieldset className="fieldset">
    <legend className="fieldset-legend">About</legend>
    <input type="text" className="input" placeholder="Type here" value={about} 
    onChange  = {(e)=> setAbout(e.target.value)}/>
    </fieldset>
    <fieldset className="fieldset">
    <legend className="fieldset-legend">Age</legend>
    <input type="text" className="input" placeholder="Type here" value={age} 
    onChange  = {(e)=> setAge(e.target.value)}/>
    </fieldset>
    <fieldset className="fieldset">
    <legend className="fieldset-legend">Gender</legend>
    <input type="text" className="input" placeholder="Type here" value={gender} 
    onChange  = {(e)=> setGender(e.target.value)}/>
    </fieldset>
     <fieldset className="fieldset">
    <legend className="fieldset-legend">PhotoURL</legend>
    <input type="text" className="input" placeholder="Type here" value={photoURL} 
    onChange  = {(e)=> setPhotoURL(e.target.value)}/>
    </fieldset>
    <p className="text-red-700 mx-auto">{error}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary mx-auto my-4" onClick={saveProfile} >Save Profile</button>
    </div>
   </div>
   {showToast && <div className="toast toast-top toast-center z-10">
  <div className="alert alert-success">
    <span>User Data updated successfully</span>
  </div>
</div>}
  </div>
  )
  
}

export default EditProfile