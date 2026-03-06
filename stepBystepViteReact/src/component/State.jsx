import { useState } from "react";
import Counter from "./Counter";

function StateRC() {
    const [fruit, setFruit]=useState("Apple");
    const changeName=() => {
        setFruit("Banana");
    }
    
    return(
        <div>
            <h1>State in React JS</h1>
            <h2>{fruit}</h2>
            <button onClick={changeName}>Change Fruit Name</button>

            <Counter />
        </div>
    )
}

export default StateRC