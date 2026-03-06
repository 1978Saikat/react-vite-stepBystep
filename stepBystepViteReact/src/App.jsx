import { useState } from "react";
import "./App.css";
import User from "./component/User";
import Todo from "./component/Todo";
import StateRC from "./component/State";
import ToggleRC from "./component/Toggle";
import MultipleCondition from "./component/Multiple";
import PropsUse from "./component/PropsUse";
import Colleges from "./component/Collegearray";
import Student from "./component/Student";
import DefaultProps from "./component/Defaultprops";
import Wrapper from "./component/Wrapper";
import Getinputfield from "./component/Getinputfield";
import Controlledcomponent from "./component/Controlledcomponent";
import Handelcheckbox from "./component/Handelcheckbox";
import Radiodropdown from "./component/Radiodropdown";
import Loopjsx from "./component/Loopjsx";
import CollegesArrayNested from "./component/Collegenested";
import UseEffectcom from "./component/Useeffectcom";
import UseeffectProps from "./component/UseeffectProps";
import ConditionalStyle from "./component/ConditionalStyle";

function App() {
  // const [counter, setCounter] = useState(0);

  // let userName= "Saikat Ghosh";
  // let age= 46;
  // let email= "saikat@gmail.com";

  // USE AS A OBJECT
  let userObject = {
    name: "Saikat Ghosh",
    age: 46,
    email: "saikat@gmail.com",
  };
  let userObject2 = {
    name: "Sima Ghosh",
    age: 40,
    email: "sima@gmail.com",
  };

  let collegeArray = ["IET", "DU", "IIT", "MIT", "NIT"];

  const [student, setStudent] = useState();

  return (
    <>
      {/* <User /> */}
      {/* <h1>Counter: {counter}</h1>
      <button onClick={() => setCounter(counter + 1)}>Increase Counter</button> */}

      {/* <Todo /> */}

      {/* <StateRC /> */}
      {/* <ToggleRC /> */}
      {/* <MultipleCondition /> */}
      {/* <PropsUse name={userName} age={age} email={email} /> */}
      {/* <PropsUse propsUse={userObject} />
      <PropsUse propsUse={userObject2} />

      <Colleges collegeName={collegeArray[0]} />
      <Colleges collegeName={collegeArray[1]} />
      <Colleges collegeName={collegeArray[2]} />
      <Colleges collegeName={collegeArray[3]} />
      <Colleges collegeName={collegeArray[4]} />

      <hr />
      {student && <Student studentName={student}/>}
      <button onClick={()=>setStudent("Bhaskar")}>Update Student Name</button> */}

      {/* Defaule Props Useing */}
      {/* <h1>Props in React JS</h1> */}
      {/* <DefaultProps nameProps="Bhaskar" />
      <DefaultProps />
      <hr /> */}
      {/* <Wrapper color="orange">
        <h3>Hi, Wrapper</h3>
      </Wrapper>
      <Wrapper>
        <h3>Hi, I am a developer.</h3>
      </Wrapper> */}

      {/* HOW TO GET INPUT FIELS VALUES */}
      {/* <Getinputfield /> */}

      {/* CONTROLLED COMPONENT */}
      {/* <Controlledcomponent /> */}

      {/* HANDEL CHECKBOX */}
      {/* <Handelcheckbox /> */}

      {/* Handel Radio Button and Dropdown */}
      {/* <Radiodropdown /> */}

      {/* Loop in JSX with Map Function */}
      {/* <Loopjsx /> */}

      {/* Array Nested Looping with Component */}
      {/* <CollegesArrayNested /> */}

      {/* UseEffect Component */}
      {/* <UseEffectcom /> */}

      {/* Handle Props Side Effect with UseEffect in Component */}
      {/* <UseeffectProps /> */}

      {/* CONDITIONAL STYLING */}
        <ConditionalStyle />
    </>
  );
}

export default App;
