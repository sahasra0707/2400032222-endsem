import React, { useReducer } from "react";

const initialStudents = [
  { id: 1, name: "Ravi", status: "" },
  { id: 2, name: "Priya", status: "" },
  { id: 3, name: "Arjun", status: "" }
];

function reducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map(s =>
        s.id === action.id ? { ...s, status: "Present" } : s
      );

    case "MARK_ABSENT":
      return state.map(s =>
        s.id === action.id ? { ...s, status: "Absent" } : s
      );

    case "RESET":
      return state.map(s => ({ ...s, status: "" }));

    default:
      return state;
  }
}

export default function AttendanceApp() {
  const [students, dispatch] = useReducer(reducer, initialStudents);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Manage Attendance Using useReducer</h2>

      {students.map(student => (
        <div key={student.id} style={{ marginBottom: "10px" }}>
          <strong>{student.name}</strong> — Status: {student.status || "Not Marked"}

          <button
            onClick={() => dispatch({ type: "MARK_PRESENT", id: student.id })}
            style={{ marginLeft: "10px" }}
          >
            Present
          </button>

          <button
            onClick={() => dispatch({ type: "MARK_ABSENT", id: student.id })}
            style={{ marginLeft: "5px" }}
          >
            Absent
          </button>
        </div>
      ))}

      <button
        onClick={() => dispatch({ type: "RESET" })}
        style={{ marginTop: "15px" }}
      >
        Reset Attendance
      </button>

      <h3 style={{ marginTop: "25px" }}>Final Attendance List</h3>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.status || "Not Marked"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}