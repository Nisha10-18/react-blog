import { useState } from "react";
import Header from "./assets/Header" 
import Clock from "./ClockComp";

function App() {
  //Default value set krne ke liye useState --> import krna 
  const [color,setColor]=useState('green')
  return (
    <div>
      <h1>Digital Clock in React Js</h1>
      {/* Click karne pe state change honi chahiye */}
      <select onChange={(event)=>setColor(event.target.value)} >
        <option value={"green"}>Green</option>
        <option value={"orange"}>Orange</option>
        <option value={"red"}>Red</option>
        <option value={"blue"}>blue</option>
        <option value={"yellow"}>Yellow</option>
        <option value={"violet"}>Violet</option>
        <option value={"pink"}>Pink</option>
        <option value={"indigo"}>Indigo</option>
        <option value={"white"}>Black</option>
      </select>
      {/* props declare within component--> and props wo value uppar wla bnta hai */}
     < Clock color={color} />
    </div>
    
  )
}

export default App;
