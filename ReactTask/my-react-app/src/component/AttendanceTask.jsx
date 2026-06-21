import { useState } from "react";

function AttendanceTask() {

  const [name, setName] = useState("");

  const [students, setStudents] = useState([]);

  // Add student name
  function addStudent() {
    if (name.trim() !== "") {
      setStudents([
        ...students,
        {
          name: name,
          status: "Absent"
        }
      ]);
      setName("");
    }
  }

  function changeStatus(index) {

    let updatedStudents = [...students];

    updatedStudents[index].status =
      updatedStudents[index].status === "Absent"
        ? "Present"
        : "Absent";

    setStudents(updatedStudents);
  }


  return (
    <div>

      <h2>Attendance System</h2>

      <input
        type="text"
        placeholder="Enter Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={addStudent}>
        Add Student
      </button>


      <ul>
        {
          students.map((student, index) => (
            <li key={index}>

              {student.name} - {student.status}

              <button onClick={() => changeStatus(index)}>
                Change
              </button>

            </li>
          ))
        }
      </ul>

    </div>
  );
}

export default AttendanceTask;