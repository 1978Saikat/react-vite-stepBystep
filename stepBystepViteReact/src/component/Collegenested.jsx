import Studentlist from "./Studentlist";

function CollegesArrayNested() {
  const collegeData = [
    {
      id: 1,
      collegeName: "IET Alwar",
      city: "Alwar",
      website: "ietalwar.ac.in",
      students: 1000,
      StudentList: [
        {
          id: "01",
          studentName: "Saikat Ghosh",
          email: "saikat@gmail.com",
          age: 20,
        },
        {
          id: "02",
          studentName: "Sima Bose",
          email: "sima@gmail.com",
          age: 18,
        },
        {
          id: "03",
          studentName: "Srija Jain",
          email: "srija@gmail.com",
          age: 17,
        },
        {
          id: "04",
          studentName: "Harshit Sidhu",
          email: "srija@gmail.com",
          age: 17,
        },
      ],
    },
    {
      id: 2,
      collegeName: "IIT Delhi",
      city: "Delhi",
      website: "ietdelhi.ac.in",
      students: 900,
      StudentList: [
        {
          id: "01",
          studentName: "Saikat Ghosh",
          email: "saikat@gmail.com",
          age: 20,
        },
        {
          id: "02",
          studentName: "Sima Bose",
          email: "sima@gmail.com",
          age: 18,
        },
        {
          id: "03",
          studentName: "Srija Jain",
          email: "srija@gmail.com",
          age: 17,
        },
        {
          id: "04",
          studentName: "Harshit Sidhu",
          email: "srija@gmail.com",
          age: 17,
        },
      ],
    },
    {
      id: 3,
      collegeName: "KPIT Kanpur",
      city: "Kanpur",
      website: "ietkanpur.ac.in",
      students: 500,
      StudentList: [
        {
          id: "01",
          studentName: "Saikat Ghosh",
          email: "saikat@gmail.com",
          age: 20,
        },
        {
          id: "02",
          studentName: "Sima Bose",
          email: "sima@gmail.com",
          age: 18,
        },
        {
          id: "03",
          studentName: "Srija Jain",
          email: "srija@gmail.com",
          age: 17,
        },
        {
          id: "04",
          studentName: "Harshit Sidhu",
          email: "srija@gmail.com",
          age: 17,
        },
      ],
    },
  ];

  return (
    <div>
      <h1>College Array Nested Looping</h1>
      {collegeData.map((college, index) => {
        return (
          <div key={index}>
            <h3>College Name: {college.collegeName}</h3>
            <ul>
                <li>Id: {college.id}</li>
                <li>City: {college.city}</li>
                <li>Website: {college.website}</li>
                <li>Students: {college.students}</li>
                <hr />
                <li>
                    <Studentlist StudentList={college.StudentList} />
                </li>
                <hr />
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export default CollegesArrayNested;
