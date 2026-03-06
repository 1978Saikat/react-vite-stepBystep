import { useState } from "react";

function Toggle() {
  const [dispaly, setDisplay] = useState(true);

  return (
    <div>
      <h1>Toggle in React JS</h1>
      <button onClick={() => setDisplay(!dispaly)}>Toggle</button>

      {dispaly ? <h1>React JS</h1> : <h1>Saikat Learning React JS </h1>}
    </div>
  );
}

export default Toggle;
