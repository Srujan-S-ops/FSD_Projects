import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("students"));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  function addStudent(e) {
    e.preventDefault();

    const trimmedId = id.trim();
    const trimmedName = name.trim();
    const trimmedCourse = course.trim();

    if (trimmedId === "" || trimmedName === "" || trimmedCourse === "") {
      alert("Please fill all fields");
      return;
    }

    if (students.some(student => student.id === trimmedId)) {
      alert("A student with this ID already exists");
      return;
    }

    const newStudent = {
      id: trimmedId,
      name: trimmedName,
      course: trimmedCourse
    };

    setStudents([...students, newStudent]);

    setId("");
    setName("");
    setCourse("");
  }

  function deleteStudent(studentId) {
    setStudents(students.filter(student => student.id !== studentId));
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1>Student Management System</h1>

      <form onSubmit={addStudent}>

        <input
          type="text"
          placeholder="Student ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />

        <button type="submit">Add Student</button>

      </form>

      <input
        className="search"
        type="text"
        placeholder="Search student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h2>Student Details</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.course}</td>
              <td>
                <button
                  className="delete"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;