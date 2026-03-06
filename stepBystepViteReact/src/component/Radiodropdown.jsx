import { useState } from "react";

function Radiodropdown() {
    const [gender, setGender]=useState('Female');
    const [cityDD, setCityDD]=useState('Delhi');
    return(
        <div>
            <h1>Handel Radio Button and Dropdown</h1>
            <h2>Select Gender</h2>
            <input type="radio" onChange={(event)=>setGender(event.target.value)} name="gender" value={"Male"} id="male" checked={gender=="Male"} />
            <label htmlFor="male">Male</label>
            <input type="radio" onChange={(event)=>setGender(event.target.value)} name="gender" value={"Female"} id="female" checked={gender=="Female"} />
            <label htmlFor="female">Female</label>

            <h3>Seleted Gender: {gender}</h3>
            <br />

            <h1>Select City</h1>
            <select defaultValue={'Delhi'}onChange={(event)=>setCityDD(event.target.value)}>
                <option value="Noida">Noida</option>
                <option value="Kolkata">Kolkata</option>
                <option value="Delhi">Delhi</option>
            </select>

            <h2>Selected City: {cityDD}</h2>
        </div>
    )
}

export default Radiodropdown;
