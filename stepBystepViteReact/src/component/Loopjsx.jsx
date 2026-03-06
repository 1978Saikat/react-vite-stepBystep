import Clock from "./Clock";
import Userloop from "./Userloop";

function Loopjsx() {
  const userData = [
    {
      name: "Saikat",
      age: 46,
      email: "saikat@gmail.com",
      id: "01",
    },
    {
      name: "Sima",
      age: 40,
      email: "sima@gmail.com",
      id: "02",
    },
    {
      name: "Srija",
      age: 25,
      email: "srija@gmail.com",
      id: "03",
    },
    {
      name: "Sakhar",
      age: 30,
      email: "sakhar@gmail.com",
      id: "04",
    },
  ];

  return (
    <div>
      {/* <h1>Loop in JSX with Map Function</h1>
      <table border="1">
        <thead>
          <tr>
            <td width="10%">ID</td>
            <td width="15%">Name</td>
            <td width="20%">Email</td>
            <td width="10%">Age</td>
          </tr>
        </thead>
        <tbody>
          {userData.map((user) => (
            <tr key={user.id}>
              <td width="10%">{user.id}</td>
              <td width="15%">{user.name}</td>
              <td width="20%">{user.email}</td>
              <td width="10%">{user.age}</td>
            </tr>
          ))}
        </tbody>
      </table> */}


      <h1>Reuse Component in Loop</h1>

      {userData.map((user)=>(
        <div key={user.id}>
            <Userloop userList={user} />
        </div>
      ))}


      <h1>Use Of Props</h1>
        <Clock />
    </div>
  );
}

export default Loopjsx;
