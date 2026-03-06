import { useState } from "react";


function Handelcheckbox() {
    const[skills, setSkills]=useState([]);

    // 
    const handleSkills=(event)=> {
        console.log(event.target.value, event.target.checked);
        if(event.target.checked){
            setSkills([...skills,event.target.value])
        }else {
            setSkills([...skills.filter((item)=>item!=event.target.value)])
        }
    }
    return(
        <div>
            <h1>Handel Checkbox</h1>

            <input onChange={handleSkills} type="checkbox" id="php" value="PHP" />
            <label htmlFor="php">PHP </label> <br /><br />

            <input onChange={handleSkills} type="checkbox" id="java" value="JAVA" />
            <label htmlFor="java">JAVA </label> <br /><br />

            <input onChange={handleSkills} type="checkbox" id="javascript" value="JavaScript" />
            <label htmlFor="javascript">JavaScript </label> <br /><br />

            <h3>{skills.toString()}</h3>
        </div>
    )
}

export default Handelcheckbox;