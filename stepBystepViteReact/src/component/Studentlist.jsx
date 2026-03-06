const Studentlist = ({StudentList}) => {
  return (
    <div>
      <h4>Student List</h4>
      {StudentList.map((student, id) => (
        <ul key={id}>
          <li>Student Id: {student.id}</li>
          <li>Name: {student.studentName}</li>
          <li>Email: {student.email}</li>
          <li>Age: {student.age}</li>
          <br />
        </ul>
      ))}
    </div>
  );
};
export default Studentlist;
