// function PropsUse(nameProps)
function PropsUse({propsUse}) {
//   console.log(nameProps.name);
// You can pass the PROPS as an OBJECT
// FUNCTION PropsUse({name})


  return (
    <div>
      <h1>Props User</h1>
      {/* <h2>{nameProps.name}</h2> */}
      {/* USE THIS WHEN YOU USE AS AM OBJECT */}
      <h2>Name: {propsUse.name}</h2>
      <h2>Age: {propsUse.age}</h2>
      <h2>Email: {propsUse.email}</h2>
      <hr />
    </div>
  );
}

export default PropsUse;
