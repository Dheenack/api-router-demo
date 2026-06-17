import { useEffect, useState, useMemo, useCallback } from "react";
import { getStudents } from "../api/studentApi";
import StudentCard from "../components/StudentCard";
import SearchBar from "../components/SearchBar";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const data = await getStudents();
    setStudents(data);
  };

  // useCallback
  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);

  // useMemo
  const filteredStudents = useMemo(() => {
    console.log("Filtering...");

    return students.filter((student) =>
      student.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [students, search]);

  return (
    <div>
      <h2>Students Page</h2>

      <button
        onClick={() => setCounter(counter + 1)}
      >
        Counter: {counter}
      </button>

      <br /><br />

      <SearchBar
        search={search}
        onSearch={handleSearch}
      />

      {filteredStudents.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
        />
      ))}
    </div>
  );
}