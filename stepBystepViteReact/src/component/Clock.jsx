import { useEffect, useState } from "react";

const Clock = () => {
  const [time, setTime] = useState(0);
const [color, setColor] = useState('black');
  useEffect(() => {
    setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
  }, []);
  return (
    <div>
        <select onChange={(event)=>setColor(event.target.value)}>
            <option value="black">Black</option>
            <option value="yellow">Yellow</option>
            <option value="green">Green</option>
            <option value="blue">Blue</option>
        </select>
      <h3 style={{backgroundColor:"red", color:color, width:"130px", padding:"5px", borderRadius:"8px"}}>
        {time}
        </h3>
    </div>
  );
};

export default Clock;
