import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addRequest, removeRequest } from "../utils/requestSlice";

const Requests = () => {

  const dispatch = useDispatch();
  const requests = useSelector(store=>store.requests)
  const fetchRequest = async () =>{
     try{
      const res = await axios.get("http://localhost:3000/user/request/received",{withCredentials:true});
      dispatch(addRequest(res.data.connectionRequest))
     }
     catch(err){
      console.log(err);
     }
  }

  const reviewRequest = async (status,_id)=>{
    try{
       await axios.post("http://localhost:3000/request/review/"+status+"/"+_id,{},{withCredentials:true});
      //console.log(res);
      dispatch(removeRequest(_id));
    }
    catch(err){
      console.log(err);
    }
  }

  useEffect(()=>{
    fetchRequest();
  },[]);

  if(!requests)
    return;
  if(requests.length===0)
    return <h1 className="my-10 text-center">No Request Found</h1>

  return (
    <div className="text-center my-10">
      <h1 className="text-bold text-white text-3xl">Connection Requests</h1>
      {
        requests.map((request)=>{
          const {_id, firstName, lastName, photoURL, age, gender, about} = request.fromUserId;
          return(
            <div key={_id} className="flex m-4 p-4 rounded-lg bg-base-300 w-2/3 mx-auto items-center justify-between">
              <div className="flex">
              <div>
                <img 
                alt ="photo"
                className="w-20 h-20 rounded-full"
                src={photoURL}
                />
              </div>
              <div className="text-left mx-4">
                <h2 className="font-bold text-xl">{firstName+" "+(lastName || "")}</h2>
                 {age && gender && <p>{gender+"- "+age}</p>}
                 <p>{about}</p>
              </div>
              </div>
              <div className="">
                  <button className="btn btn-primary mx-2" onClick={()=>reviewRequest("rejected",request._id)}>Reject</button>
                  <button className="btn btn-secondary" onClick={()=>reviewRequest("accepted",request._id)}>Accept</button>
                 </div>  
            </div>
          )
        })
      }
        
    </div>
  )
}

export default Requests;