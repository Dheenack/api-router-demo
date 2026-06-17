import React from "react";

const StudentCard = React.memo(({ student }) => {
  console.log("Rendering:", student.name);

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        margin: "10px"
      }}
    >
      <h3>{student.name}</h3>
      <p>{student.email}</p>
      <p>{student.company.name}</p>
    </div>
  );
});

export default StudentCard;