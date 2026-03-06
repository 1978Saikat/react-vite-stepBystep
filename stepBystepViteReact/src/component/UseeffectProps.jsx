import PrposCode from "./UseeffectPropsCode";
import React, { use, useState } from "react";

function UseeffectProps() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(0);
  const [display, setDisplay] = useState(true);

  
  return (
    <div>
      <h1>Handle Props Side Effect with UseEffect in Component</h1>   
      {
        display?<PrposCode count={count} data={data}/>:null
      }
      <button onClick={()=>setCount(count + 1)}>Counter</button>
      <button onClick={()=>setData(data + 1)}>Data</button>
      <button onClick={()=>setDisplay(!display)}>Toggle</button>
    </div>
  );
}

export default UseeffectProps;
