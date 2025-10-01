import { Outlet, useNavigate } from "react-router-dom"
import NavBar from "./NavBar"
import Footer from "./Footer"
import { useDispatch } from "react-redux"
import axios from "axios"
import { useEffect } from "react"
import {addUser} from "../utils/userSlice"

const Body = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate()
  const fetchUser = async ()=>{
    try{
      const user = await axios.get("http://localhost:3000/profile/view",
      {
        withCredentials: true,
      });
     dispatch(addUser(user.data));
    }
    catch(err){
      if(err.status === 401)
      {
        navigate("/login");
      }
      console.log(err);
    }
  }

  useEffect(()=>{
    fetchUser();
  },[])
  return (
    <div>
      <NavBar/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default Body