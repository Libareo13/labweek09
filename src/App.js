import React, { useState } from "react";
import logo from "./logo.svg";
import "./App.css";

function App() {
  // define student state (this is the missing part)
  const [student] = useState({
    name: "Libareo Barbour",
    course: "COMP3123 - Full Stack Development I",
    lab: "Week 09 - React JS",
    semester: "Semester 3",
    college: "George Brown College (Casa Loma Campus)",
  });

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>React Lab Week 09</h1>

        <div className="card">
          <h2>Student Information</h2>
          <p><strong>Name:</strong> {student.name}</p>
          <p><strong>Course:</strong> {student.course}</p>
          <p><strong>Lab:</strong> {student.lab}</p>
          <p><strong>Semester:</strong> {student.semester}</p>
          <p><strong>College:</strong> {student.college}</p>
        </div>

        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
