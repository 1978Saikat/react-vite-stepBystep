import React, { useState, useEffect } from "react";
function UseEffectcom() {
  const [counter, setCounter] = useState(0);
  const [data, setData] = useState(0);

  // ********************
  // WHEN WE ONLY WANT TO CALL THE FUNCTION ON COUNTER BUTTON
  // ********************
  useEffect(() => {
    // callOnce();
    counterFunction();
  }, [counter]);

  function counterFunction() {
    console.log("CounterFunction", counter);
  }

  function callOnce() {
    console.log("This is called once");
  }

  return (
    <div>
      <h1>UseEffect</h1>
      <button onClick={() => setCounter(counter + 1)}>Counter {counter}</button>
      <button onClick={() => setData(data + 1)}>Data {data}</button>
    </div>
  );
}

export default UseEffectcom;
