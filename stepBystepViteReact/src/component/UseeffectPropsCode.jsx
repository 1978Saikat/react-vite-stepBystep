import { use, useEffect } from "react";

function PrposCode({ count, data }) {

  const handleCounter = () => {
    console.log("HandelCounter Call");
  };

  const handleData = () => {
    console.log("HandelData Call");
  };

  useEffect(() => {
    handleCounter();
  }, []);

  useEffect(() => {
    handleData();
  }, [data]);


  useEffect(() => {
    console.log("Update phase only");    
  }, [count]);

  useEffect(() => {
    return () => {
        console.log("Unmount phase only");
    };    
  }, []);

  return (
    <div>
      <h2>Counter Value {count}</h2>
      <h2>Data Value {data}</h2>
    </div>
  );
}

export default PrposCode;
