import axios from "axios";

const UserCard = ({user}) => {

  const handleSendRequest = async (status,userId)=>{
   try{
    await axios.post("http://localhost:3000/request/send/"+status+"/"+userId,{},{withCredentials:true})
   }
   catch(err){
     console.log(err);
   }
  }

  const {firstName, lastName, age, gender, about,_id} = user;

  const photoURL = user?.photoURL ?? "https://via.placeholder.com/400x250";
  console.log(photoURL)
 // const skills = user?.skills ?? [];
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      className="h-100 w-full"
      src={photoURL}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{firstName+" "+(lastName || " ")}</h2>
    {gender && age && <p>{gender+"- "+age}</p>}
    <p>{about}</p>
    <div className="card-actions justify-end mx-auto">
      <button className="btn btn-primary" onClick={()=>handleSendRequest("ignored",_id)}>Ignore</button>
      <button className="btn btn-secondary" onClick={()=>handleSendRequest("interested",_id)}>Interested</button>
    </div>
  </div>
</div>
    </div>
  )
}

export default UserCard;