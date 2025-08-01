import { useState } from "react";
import axios from 'axios';
function Signup()
{
    // object store 
    let[data,setData]=useState({
        username:"JP",
        email:"",
        password:"",
        mobileno:"",
        
    })
    let handlechange=(e)=>{//e -> input tag
        setData({...data,[e.target.name]:e.target.value});
        // username:"h",
        // email:"",
        // password:"",
        // mobileno:""
        console.log(data);
    
        
    }
     let[err,setErr]=useState({
            username:"",
            email:"",
            password:"",
            mobileno:""
        })
     
    let validateInputs=()=>{
              let errorhandle={};//errorhandle={username:"username is required,email:"}
              if(data.username==="")  errorhandle.username="Username is Required"
               if(data.email==="")  errorhandle.email="Email is Required"
               if(data.password==="")  errorhandle.password="Password is Required"
                if(data.mobileno==="")  errorhandle.mobileno="mobileno is Required"
              return errorhandle;
    }


    let handleSubmit=(e)=>{
        e.preventDefault();
        let errdata=validateInputs();
        // let[err,setErr]=useState({
        //     username:"",
        //     email:"",
        //     password:"Password is Required",
        //     mobileno:""
        // })
        setErr(errdata);
        console.log(errdata);
        if( !errdata.username && !errdata.email && !errdata.password && !errdata.mobileno)
        {
            // add to 
            axios.post("http://127.0.0.1:5600/signup",data,{
                headers:{
                    "Content-Type":"application/json"
                }
            })
            .then((res)=>alert(res.data.msg))
            .catch((err)=>alert(err.response.data.msg)
            )
            // .finally()
        
        }
        
        // axios and fetxh
       
    }
    return(
        <>
           {/* username email password mobileno */}
           <form>
                <h1>SIgn Up</h1>
                                                                                                                    {/* h */}
                <input type="text" placeholder="Username" value={data.username} name="username" onChange={handlechange} disabled/><br /> 
                <span style={{color:"red"}}>{err.username!=""?err.username:""}</span><br /> 
                <input type="email" placeholder="Email" value={data.email} name="email" onChange={handlechange}/><br />
                <span style={{color:"red"}}>{err.email!=""?err.email:""}</span><br /> 

                <input type="password" placeholder="Password" value={data.password} name="password" onChange={handlechange}/><br />
                <span style={{color:"red"}}>{err.password!=""?err.password:""}</span><br /> 

                <input type="number" placeholder="Mobileno" value={data.mobileno} name="mobileno" onChange={handlechange}/><br />
                <span style={{color:"red"}}>{err.mobileno!=""?err.mobileno:""}</span><br /> 

                <button onClick={handleSubmit}>Submit</button><br />
           </form>
        </>
    )
}
export default Signup;




// hello
// hello remove
// hi welcome 
// 


/*

mongoose -> mongodb

backedn:   express


frontend backend database:  cors
    



*/
