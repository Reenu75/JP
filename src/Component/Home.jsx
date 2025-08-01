import { useEffect, useState } from "react";
import App from "../App";
import axios from 'axios'

function Home(){
    // let[email,setEmail]=useState("");
    let[datas,setDatas]=useState([]);
    let[form,setForm]=useState(false)
    let[data,setData]=useState({
        username:"",
        email:"",
        password:"",
        mobileno:"",
        
    })
    const[id,setId]=useState()
  
    // let fetchdata=()=>{
    //    axios.get("http://127.0.0.1:5600/onedata/"+email,{
    //             headers:{
    //                 "Content-Type":"application/json"
    //             }
    //         })
    //         .then((res)=>setData(res.data.users))
    //         .catch((err)=>console.log(err.response.data.msg)
    //         )
    // }
    let handlechange=(e)=>{//e -> input tag
        setData({...data,[e.target.name]:e.target.value});
        // username:"h",
        // email:"",
        // password:"",
        // mobileno:""
        console.log(data);
    
        
    }
    let fetchdata=()=>{
       axios.get("http://127.0.0.1:5600/alldata",{
                headers:{
                    "Content-Type":"application/json"
                }
            })
            .then((res)=>setDatas(res.data.users))
            .catch((err)=>console.log(err.response.data.msg)
            )
    }
    fetchdata()

    let deleteuser=(id)=>{
        axios.delete("http://127.0.0.1:5600/deleteuser/"+id)
        .then((res)=>console.log(res))
        .catch((err)=>console.log(err))
    }
    
    let UpdateUser=(id,username,email,password,mobileno)=>{
        setForm(true)
        setData({
           username:username,
           email:email,
           password:password,
           mobileno:mobileno ,
        
        })
        setId(id)
    }
    
    let updateData=()=>{
        axios.put("http://127.0.0.1:5600/updateuser/"+id,data,{
            headers:{
                "Content-Type":"application/json"
            }
        }).then((res)=>console.log(res))
        .catch((err)=>console.log(err))
    }
    return( 
        <>
        {/* <input type="email" placeholder="Enter EMail" value={email} onChange={(e)=>setEmail(e.target.value)}/>
         <button onClick={fetchdata}>Fetch</button>
         <h1>Name :{data.username}</h1>
         <h1>Email :{data.email}</h1>
         <h1>Password :{data.password}</h1> */}
         {


 !form? <>
 <table border={1}>
        <thead>
            <tr>
                <th>S.No</th>
                {/* <th>Id</th> */}
                <th>Username</th>
                <th>Email</th>
                <th>Password</th>
                <th>Mobileno</th>
                <th>Update</th>
                <th>Delete</th>
            </tr>
        </thead>
        <tbody>
            {
             datas.map((e,i)=>{
                return(
                    <tr>
                        <td>{i+1}</td>
                        {/* <td>{e._id}</td> */}
                        <td>{e.username}</td>
                        <td>{e.email}</td>
                        <td>{e.password}</td>
                        <td>{e.mobileno}</td>
                        <td><button onClick={()=>UpdateUser(e._id,e.username,e.email,e.password,e.mobileno)}>Update</button></td>
                        <td><button onClick={()=>deleteuser(e._id)}>Delete</button></td>
                    </tr>
                )
             })
            }
        </tbody>
       </table>
</>
:

     <form>
                <h1>SIgn Up</h1>
                                                                                                                    {/* h */}
                <input type="text" placeholder="Username" value={data.username} name="username" onChange={handlechange} /><br /> 
                <input type="email" placeholder="Email" value={data.email} name="email" onChange={handlechange}/><br />

                <input type="password" placeholder="Password" value={data.password} name="password" onChange={handlechange}/><br />

                <input type="number" placeholder="Mobileno" value={data.mobileno} name="mobileno" onChange={handlechange}/><br />

                <button onClick={updateData}>Submit</button><br />
           </form>

         }
      
        </>
    )

}
export default Home;
