import { useEffect, useState } from "react";
const Clock=({color}) => {
    const [time,setTime]=useState(0);
    //useEffect- update components
useEffect(()=>{
   setInterval(()=> {
    setTime(new Date().toLocaleTimeString()); //updating with help of date (within date time)
    },1000); //1000ms - 1 sec
    },[])
    return (
        <div>
            <h1 
            style = {{color:color, backgroundColor:'white' , width:"200px" , padding:"10px" , borderRadius:"5px" , border:"10px"}}>{time}</h1>
        </div>
    )
}
export default Clock
